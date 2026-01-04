// Sticky Button
class StickyBuyButton extends HTMLElement {
  constructor() {
    super();

    this.activeClass = "sticky-active";
  }

  connectedCallback() {
    this.initialize();
  }

  initialize() {
    const btn = this.querySelector(".product-form__submit-sticky");

    const forObserver = document.querySelectorAll(
      ".add-to-cart-button, .product__title"
    );

    let intersected = [];

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const variantId = btn.dataset.variantId;
      if (variantId) {
        btn.querySelector(".loading__spinner").classList.remove("hidden");
        btn.querySelector("span").classList.add("hidden");
        stickyAddToCartHandler(variantId, btn);
      } else {
        console.error("Variant Id Not Found");
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        isIntersecting
          ? intersected.push(target)
          : (intersected = intersected.filter((item) => item !== target));
      });

      if (intersected.length) {
        this.classList.remove(this.activeClass);
      } else {
        this.classList.add(this.activeClass);
      }
    });

    forObserver.forEach((item) => {
      observer.observe(item);
    });
  }
}

customElements.define("sticky-buy-button", StickyBuyButton);

async function stickyAddToCartHandler(variantId, btn) {
  const itemsToAdd = [
    {
      id: variantId,
      quantity: 1,
    },
  ];

  this.cart =
    document.querySelector("cart-notification") ||
    document.querySelector("cart-drawer");
  const sectionsToRender = this.cart
    .getSectionsToRender()
    .map((section) => section.id);
  const formData = {
    items: itemsToAdd,
    sections: sectionsToRender,
  };

  try {
    const res = await fetch("/cart/add.js", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      const data = await res.json();
      this.cart.renderContents(data);
      btn.querySelector(".loading__spinner").classList.add("hidden");
      btn.querySelector("span").classList.remove("hidden");
    } else {
      const err = await res.json();
      alert(err.description || "Something went wrong");
      btn.querySelector(".loading__spinner").classList.add("hidden");
      btn.querySelector("span").classList.remove("hidden");
    }
  } catch (error) {
    console.error("Fetch error:", error);
    alert("Network error. Please try again.");
    btn.querySelector(".loading__spinner").classList.add("hidden");
    btn.querySelector("span").classList.remove("hidden");
  }
}
