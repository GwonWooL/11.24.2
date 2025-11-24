const addBtn = document.querySelectorAll(".addBtn")

addBtn.forEach((button) => {
    button.addEventListener("click", () => {
        const li = button.closest("li")

        const name = li.querySelector("h2").innerText
        const price = li.querySelector("h3").innerText

        const cart = JSON.parse(localStorage.getItem("cart")) || []

        const product = {
            name, price
        }
        
        cart.push(product)
        localStorage.setItem("cart", JSON.stringify(cart));
        alert(`'${name}'(이)가 장바구니에 상품이 담겼습니다.`)
    })
})
