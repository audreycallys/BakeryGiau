const buttons = document.querySelectorAll(".filter-btn");
      const products = document.querySelectorAll(".product");

      buttons.forEach((button) => {
        button.addEventListener("click", () => {
          const filter = button.getAttribute("data-filter");

          buttons.forEach((btn) => {
            btn.classList.remove("bg-[#3E000D]", "text-white");
            btn.classList.add("bg-[#F0F0F0]");
          });

          button.classList.remove("bg-[#F0F0F0]");
          button.classList.add("bg-[#3E000D]", "text-white");

          products.forEach((product) => {
            const category = product.getAttribute("data-category");

            if (filter === "all" || category.includes(filter)) {
              product.style.display = "block";
            } else {
              product.style.display = "none";
            }
          });
        });
      });