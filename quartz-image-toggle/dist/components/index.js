
import { h } from "preact";

const STORAGE_KEY = "quartz-show-images";

const ImageToggle = () => {
  const Component = ({ fileData }) => {
    if (fileData.slug !== "index") return null;

    return h("div", { class: "image-toggle" },
      h("button", {
        type: "button",
        id: "image-toggle-button"
      }, "\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0438: \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B")
    );
  };

  Component.css = `
    .image-toggle {
      margin: 1rem 0;
    }

    .image-toggle button {
      cursor: pointer;
      padding: 0.4rem 0.8rem;
      border: 1px solid var(--lightgray);
      border-radius: 5px;
      background: var(--light);
      color: var(--dark);
      font: inherit;
    }

    html.hide-note-images article.popover-hint
      .markdown-preview-view.markdown-rendered img {
      display: none !important;
    }
  `;

  Component.afterDOMLoaded = `
    (() => {
      const storageKey = "${STORAGE_KEY}";

      function applyImageSetting() {
        const showImages = localStorage.getItem(storageKey) !== "false";

        document.documentElement.classList.toggle(
          "hide-note-images",
          !showImages
        );

        const button = document.getElementById("image-toggle-button");

        if (button) {
          button.textContent = showImages
            ? "\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0438: \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B"
            : "\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0438: \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B";
        }
      }

      document.addEventListener("click", (event) => {
        if (event.target?.id !== "image-toggle-button") return;

        const showImages = localStorage.getItem(storageKey) !== "false";
        localStorage.setItem(storageKey, String(!showImages));
        applyImageSetting();
      });

      document.addEventListener("nav", applyImageSetting);
      applyImageSetting();
    })();
  `;

  return Component;
};

export { ImageToggle };
