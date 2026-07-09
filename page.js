document.addEventListener("DOMContentLoaded", () => {
    // 1. تحديد العناصر الأساسية من الـ DOM
    // ملاحظة: قم بتعديل الكلاسات (.class) بناءً على ملف HTML الخاص بك إذا كانت مختلفة
    const cartItems = document.querySelectorAll(".cart-item"); // كل منتج في السلة
    const totalPriceElement = document.querySelector(".total-price"); // عنصر السعر الإجمالي

    // دالة لتحديث السعر الإجمالي للسلة بأكملها
    function updateTotalPrice() {
        let total = 0;
        const activeItems = document.querySelectorAll(".cart-item"); // إعادة تحديد العناصر المتبقية فقط

        activeItems.forEach(item => {
            // جلب سعر القطعة الواحدة وتحويله لرقم (تأكد من تنظيف النص من علامة $ أو ج.م)
            const priceElement = item.querySelector(".item-price");
            const price = parseFloat(priceElement.textContent.replace(/[^0-9.]/g, ""));
            
            // جلب الكمية الحالية
            const quantityElement = item.querySelector(".quantity");
            const quantity = parseInt(quantityElement.textContent);

            // إضافة إجمالي المنتج إلى المجموع الكلي
            total += price * quantity;
        });

        // تحديث النص في شاشة السعر الإجمالي
        if (totalPriceElement) {
            totalPriceElement.textContent = `$${total.toFixed(2)}`;
        }
    }

    // 2. إضافة الأحداث (Events) لكل منتج في السلة
    cartItems.forEach(item => {
        const plusBtn = item.querySelector(".plus-btn");
        const minusBtn = item.querySelector(".minus-btn");
        const deleteBtn = item.querySelector(".delete-btn");
        const likeBtn = item.querySelector(".like-btn");
        const quantityElement = item.querySelector(".quantity");

        // أ - زر الزيادة (+)
        if (plusBtn) {
            plusBtn.addEventListener("click", () => {
                let currentQty = parseInt(quantityElement.textContent);
                quantityElement.textContent = currentQty + 1;
                updateTotalPrice(); // تحديث السعر الإجمالي
            });
        }

        // ب - زر النقصان (-)
        if (minusBtn) {
            minusBtn.addEventListener("click", () => {
                let currentQty = parseInt(quantityElement.textContent);
                if (currentQty > 1) { // منع الكمية من النزول تحت 1
                    quantityElement.textContent = currentQty - 1;
                    updateTotalPrice(); // تحديث السعر الإجمالي
                }
            });
        }

        // ج - زر الحذف (Delete)
        if (deleteBtn) {
            deleteBtn.addEventListener("click", () => {
                item.remove(); // حذف عنصر المنتج تماماً من الـ DOM
                updateTotalPrice(); // إعادة حساب السعر الإجمالي بعد الحذف
            });
        }

        // د - زر الإعجاب (Like) على شكل قلب
        if (likeBtn) {
            likeBtn.addEventListener("click", () => {
                // تبديل كلاس 'is-active' لتغيير اللون عبر CSS
                likeBtn.classList.toggle("is-active");
                
                // تغيير اللون مباشرة إذا لم تكن تستخدم كلاس CSS للون
                if (likeBtn.classList.contains("is-active")) {
                    likeBtn.style.color = "red"; // اللون عند الإعجاب
                } else {
                    likeBtn.style.color = "black"; // اللون الافتراضي (أو رمادي)
                }
            });
        }
    });

    // تشغيل الدالة لأول مرة لحساب السعر المبدئي عند تحميل الصفحة
    updateTotalPrice();
});