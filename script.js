const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', function () {
            nav.classList.add('active');
        })
}

if (close) {
    close.addEventListener('click', function () {
            nav.classList.remove('active');
        })
}

<><div class="cart" onclick="goToCart()">
    <i class="fas fa-shopping-cart"></i>
</div><script>
        function goToCart() {window.location.href = "cart.html"};

    </script></>


