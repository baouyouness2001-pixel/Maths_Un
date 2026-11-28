/* ==========================================================================
   lock.js — نظام قفل الشوابتر برمز (الخطوة 1-ب)
   --------------------------------------------------------------------------
   كيف يعمل؟
     - في config.js: قائمة الشوابتر المقفولة + بصمة SHA-256 لرمز كل شابتر.
     - الزائر يضغط على شابتر مقفول → تظهر نافذة أنيقة فيها:
         1) زر واتساب برسالة جاهزة لطلب الرمز.
         2) حقل «أدخل رمز الفتح» وزر «افتح».
     - الرمز الصحيح: يُقارن بصرماً (hash) بالبصمة في config.js، ثم:
         حركة فتح القفل + تأثير نجاح + حفظ الفتح في localStorage.
     - الرمز الخاطئ: اهتزاز خفيف + رسالة «رمز غير صحيح».
     - الرمز الصحيح لا يُعرض أبداً في الواجهة (لا يوجد في أي ملف ظاهر).

   صدق مهم عن هذا القفل:
     هذا قفل واجهة فقط. البصمة تُصعّب الأمر على المبتدئ لكنها لا تمنع
     شخصاً يفتح كود الموقع. الحماية الحقيقية: عدم رفع ملفات المحتوى
     المقفولة إلى الـrepo حتى يحين وقت فتحها.

   الاستعمال من بقية الملفات:
     LockSys.isLocked(chapId)                      ← هل الشابتر مقفول؟
     LockSys.openModal(chapId, { onSuccess: fn })  ← فتح نافذة القفل
   ========================================================================== */

"use strict";

const LockSys = (function(){

  /* ---------- الحالة المحفوظة في متصفح الزائر ---------- */
  const UNLOCK_KEY = "yb-unlocked";   /* { chap3: true, ... } */

  function unlockedMap(){
    return lsGet(UNLOCK_KEY, {});
  }

  function configFor(chapId){
    return (CONFIG.locks && CONFIG.locks[chapId]) || null;
  }

  /* ---------- هل الشابتر مقفول لهذا الزائر؟ ---------- */
  function isLocked(chapId){
    const cfg = configFor(chapId);
    if(!cfg || !cfg.locked) return false;   /* مفتوح للجميع أو غير معرّف */
    return !unlockedMap()[chapId];          /* مقفول ولم يفتحه الزائر بعد */
  }

  /* ---------- التحقق من رمز (مقارنة بصمة فقط — لا يوجد رمز في الملفات) ---------- */
  function checkCode(chapId, code){
    const cfg = configFor(chapId);
    if(!cfg || !cfg.hash) return false;     /* لا بصمة = لا رمز يعمل حتى يضبطها صاحب الموقع */
    const given = sha256Hex(String(code).trim());
    return given === String(cfg.hash).trim().toLowerCase();
  }

  /* ---------- حفظ الفتح في المتصفح ---------- */
  function unlock(chapId){
    const m = unlockedMap();
    m[chapId] = true;
    lsSet(UNLOCK_KEY, m);
  }

  /* ---------- أيقونات محلية ---------- */
  const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.7-.6-2.9-1.3-4.8-4.2-5-4.4-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5.3.6.9 2.2 1 2.3.1.2.1.3 0 .5-.3.7-.7 1-.5 1.3.7 1.2 1.6 2 2.7 2.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.3 1.1c.3.2.5.3.6.4 0 .2 0 .7-.2 1.4z"/></svg>';
  const LOCK_CLOSED = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  const LOCK_OPEN   = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.9-.9"/></svg>';
  const CHECK_ICON  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

  /* ---------- جذر النافذة (يُنشأ عند الحاجة) ---------- */
  function ensureRoot(){
    let root = document.getElementById("lock-root");
    if(!root){
      root = document.createElement("div");
      root.id = "lock-root";
      document.body.appendChild(root);
    }
    return root;
  }

  /* ---------- نافذة القفل ---------- */
  let pendingOnSuccess = null;

  function openModal(chapId, options){
    const chapter = getChapter(chapId);
    if(!chapter) return;
    pendingOnSuccess = (options && options.onSuccess) || null;

    const root = ensureRoot();
    root.innerHTML = `
      <div class="lock-backdrop" id="lock-backdrop" role="dialog" aria-modal="true" aria-label="فتح شابتر برمز">
        <div class="lock-modal" id="lock-modal">
          <div class="lock-icon" id="lock-icon">${LOCK_CLOSED}</div>
          <h3 class="lock-title">هذا الشابتر مقفول</h3>
          <p class="lock-sub">
            الشابتر ${chapter.num} — ${chapter.titleAr}<br>
            أرسل لي رسالة واتساب لأعطيك رمز الفتح، أو أدخل الرمز إن كان لديك:
          </p>
          <a class="btn btn-wa btn-big" id="lock-wa-btn" target="_blank" rel="noopener">
            ${WA_ICON} طلب الرمز على واتساب
          </a>
          <input class="lock-input" id="lock-code-input" type="text"
                 placeholder="أدخل رمز الفتح" autocomplete="off" spellcheck="false">
          <button class="btn btn-primary btn-big lock-open-btn" id="lock-open-btn" type="button">افتح</button>
          <p class="lock-error" id="lock-error"></p>
          <button class="btn btn-ghost lock-close" id="lock-close-btn" type="button">إغلاق</button>
        </div>
      </div>`;

    /* رسالة واتساب الجاهزة بالصيغة المطلوبة، تبدأ باسم الزائر */
    $("#lock-wa-btn").href = whatsappLink(lockUnlockMsg(chapter.num));

    const backdrop = $("#lock-backdrop");
    const modal    = $("#lock-modal");
    const input    = $("#lock-code-input");
    const errEl    = $("#lock-error");

    requestAnimationFrame(() => backdrop.classList.add("show"));
    setTimeout(() => input.focus(), 320);

    function close(callSuccess){
      backdrop.classList.remove("show");
      setTimeout(() => {
        const r = document.getElementById("lock-root");
        if(r) r.innerHTML = "";
        if(callSuccess && pendingOnSuccess){
          const fn = pendingOnSuccess;
          pendingOnSuccess = null;
          fn();
        }
      }, 260);
    }

    function wrongCode(){
      errEl.textContent = "رمز غير صحيح";
      modal.classList.remove("shake");
      void modal.offsetWidth;            /* إعادة تشغيل حركة الاهتزاز */
      modal.classList.add("shake");
      input.focus();
      input.select();
      setTimeout(() => modal.classList.remove("shake"), 500);
      setTimeout(() => { errEl.textContent = ""; }, 2600);
    }

    function tryOpen(){
      const code = input.value;
      if(checkCode(chapId, code)){
        /* نجاح: قفل ينفتح + تأثير نجاح + حفظ */
        unlock(chapId);
        modal.classList.add("success");
        $("#lock-icon").innerHTML = LOCK_OPEN + '<span class="lock-check">' + CHECK_ICON + "</span>";
        showToast("أحسنت! تم فتح الشابتر " + chapter.num);
        setTimeout(() => close(true), 1200);
      }else{
        wrongCode();
      }
    }

    $("#lock-open-btn").addEventListener("click", tryOpen);
    input.addEventListener("keydown", (e) => {
      if(e.key === "Enter"){ e.preventDefault(); tryOpen(); }
    });
    $("#lock-close-btn").addEventListener("click", () => close(false));
    backdrop.addEventListener("click", (e) => {
      if(e.target === backdrop) close(false);
    });
  }

  /* ---------- الواجهة العامة ---------- */
  return {
    isLocked: isLocked,
    checkCode: checkCode,
    openModal: openModal,
  };
})();
