"use strict";

/*
  JavaScript DOM Practical Tasks — 54 Complete Solutions

  Browser usage:
    <script src="JavaScript DOM 54 Code Challenges Solutions.js"></script>
    <script>
      DOMSolutions.task09SetHeadingText(document.querySelector("h2"));
    </script>

  Every task is implemented as a reusable function. Elements are passed as
  parameters so the solutions can work with different HTML pages.
*/

(function exposeDOMSolutions(global) {
  // =======================================================
  // A) DOM Selectors — Tasks 1-8
  // =======================================================

  // 1) Select h1 using three different selectors.
  function task01SelectH1ThreeWays(documentRef, id = "main-title") {
    const byId = documentRef.getElementById(id);
    const byQuerySelector = documentRef.querySelector("h1");
    const byTagName = documentRef.getElementsByTagName("h1")[0];
    const texts = [
      byId?.textContent ?? null,
      byQuerySelector?.textContent ?? null,
      byTagName?.textContent ?? null,
    ];
    console.log(...texts);
    return texts;
  }

  // 2) Change only the second paragraph.
  function task02ChangeSecondParagraph(
    documentRef,
    text = "Second paragraph changed",
  ) {
    const paragraphs = documentRef.querySelectorAll("p");
    if (paragraphs[1]) paragraphs[1].textContent = text;
    return paragraphs[1] ?? null;
  }

  // 3) Change every .item element to blue.
  function task03ColorItemsBlue(documentRef) {
    const items = documentRef.querySelectorAll(".item");
    items.forEach((item) => {
      item.style.color = "blue";
    });
    return items;
  }

  // 4) Read and log #username.
  function task04ReadUsername(documentRef) {
    const value = documentRef.getElementById("username")?.value ?? "";
    console.log(value);
    return value;
  }

  // 5) Add a red border to all buttons.
  function task05BorderAllButtons(documentRef) {
    const buttons = documentRef.querySelectorAll("button");
    buttons.forEach((button) => {
      button.style.border = "1px solid red";
    });
    return buttons;
  }

  // 6) Select the first li inside a ul.
  function task06SelectFirstListItem(documentRef) {
    return documentRef.querySelector("ul > li:first-child");
  }

  // 7) Select with an attribute selector.
  function task07SelectByDataId(documentRef, id = "5") {
    return documentRef.querySelector(`[data-id="${id}"]`);
  }

  // 8) Check an element's tag name.
  function task08GetTagName(element) {
    const tagName = element?.tagName ?? null;
    console.log(tagName);
    return tagName;
  }

  // =======================================================
  // B) Text, HTML, Styles — Tasks 9-16
  // =======================================================

  // 9) Change h2 text.
  function task09SetHeadingText(heading, text = "Welcome to DOM!") {
    heading.textContent = text;
    return heading;
  }

  // 10) Replace div content with strong text.
  function task10SetStrongHTML(div, text = "Hello") {
    div.replaceChildren();
    const strong = div.ownerDocument.createElement("strong");
    strong.textContent = text;
    div.append(strong);
    return div;
  }

  // 11) Change button background when the page loads.
  function task11SetButtonBackgroundOnLoad(
    windowRef,
    button,
    color = "gold",
  ) {
    const applyColor = () => {
      button.style.backgroundColor = color;
    };
    if (windowRef.document.readyState === "loading") {
      windowRef.addEventListener("DOMContentLoaded", applyColor, { once: true });
    } else {
      applyColor();
    }
    return applyColor;
  }

  // 12) Change all paragraph font sizes.
  function task12SetParagraphFontSize(documentRef, size = "20px") {
    const paragraphs = documentRef.querySelectorAll("p");
    paragraphs.forEach((paragraph) => {
      paragraph.style.fontSize = size;
    });
    return paragraphs;
  }

  // 13) Add the active class.
  function task13AddActiveClass(element) {
    element.classList.add("active");
    return element;
  }

  // 14) Toggle a class.
  function task14ToggleClass(element, className = "active") {
    return element.classList.toggle(className);
  }

  // 15) Hide an element.
  function task15HideElement(element) {
    element.style.display = "none";
    return element;
  }

  // 16) Set image src dynamically.
  function task16SetImageSource(image, source = "photo.jpg") {
    image.src = source;
    return image;
  }

  // =======================================================
  // C) Event Listeners — Tasks 17-26
  // =======================================================

  // 17) Alert on button click.
  function task17AlertOnClick(button, alertImpl = global.alert) {
    const handler = () => alertImpl("Button clicked!");
    button.addEventListener("click", handler);
    return handler;
  }

  // 18) Change a div color when clicked.
  function task18ChangeDivColorOnClick(div, color = "tomato") {
    const handler = () => {
      div.style.backgroundColor = color;
    };
    div.addEventListener("click", handler);
    return handler;
  }

  // 19) Enlarge image on mouseover and restore it on mouseout.
  function task19ImageHoverResize(image, largeWidth = "300px") {
    const originalWidth = image.style.width || `${image.width}px`;
    image.addEventListener("mouseover", () => {
      image.style.width = largeWidth;
    });
    image.addEventListener("mouseout", () => {
      image.style.width = originalWidth;
    });
    return image;
  }

  // 20) Log input text on keyup.
  function task20LogInputOnKeyup(input, logger = console.log) {
    const handler = (event) => logger(event.currentTarget.value);
    input.addEventListener("keyup", handler);
    return handler;
  }

  // 21) Prevent form reload.
  function task21PreventFormReload(form, callback = () => {}) {
    const handler = (event) => {
      event.preventDefault();
      callback(event);
    };
    form.addEventListener("submit", handler);
    return handler;
  }

  // 22) Change only the clicked li.
  function task22ColorClickedListItem(items, color = "khaki") {
    items.forEach((item) => {
      item.addEventListener("click", (event) => {
        event.currentTarget.style.backgroundColor = color;
      });
    });
    return items;
  }

  // 23) Disable a button after its first click.
  function task23DisableAfterFirstClick(button) {
    const handler = () => {
      button.disabled = true;
    };
    button.addEventListener("click", handler, { once: true });
    return handler;
  }

  // 24) Make paragraph text bold on double-click.
  function task24BoldOnDoubleClick(paragraph) {
    const handler = () => {
      paragraph.style.fontWeight = "bold";
    };
    paragraph.addEventListener("dblclick", handler);
    return handler;
  }

  // 25) Log event.target.
  function task25LogClickedTarget(container, logger = console.log) {
    const handler = (event) => logger(event.target);
    container.addEventListener("click", handler);
    return handler;
  }

  // 26) Trigger a function when Enter is pressed.
  function task26TriggerOnEnter(input, callback) {
    const handler = (event) => {
      if (event.key === "Enter") callback(event);
    };
    input.addEventListener("keydown", handler);
    return handler;
  }

  // =======================================================
  // D) DOM Traversing — Tasks 27-32
  // =======================================================

  // 27) Parent of a button.
  function task27GetButtonParent(button) {
    console.log(button.parentElement);
    return button.parentElement;
  }

  // 28) Children of a ul.
  function task28GetListChildren(list) {
    console.log(list.children);
    return list.children;
  }

  // 29) Next element sibling.
  function task29GetNextSibling(element) {
    return element.nextElementSibling;
  }

  // 30) Previous element sibling.
  function task30GetPreviousSibling(paragraph) {
    return paragraph.previousElementSibling;
  }

  // 31) Log the clicked item's parent and its children.
  function task31LogFamilyOnClick(element, logger = console.log) {
    const handler = (event) => {
      const parent = event.currentTarget.parentElement;
      logger(parent, parent?.children ?? null);
    };
    element.addEventListener("click", handler);
    return handler;
  }

  // 32) Navigate from child to document.body.
  function task32NavigateToBody(child) {
    let current = child;
    while (current && current !== child.ownerDocument.body) {
      current = current.parentElement;
    }
    return current;
  }

  // =======================================================
  // E) Creating Elements — Tasks 33-40
  // =======================================================

  // 33) Create and append an li.
  function task33AppendListItem(list, text = "New item") {
    const item = list.ownerDocument.createElement("li");
    item.textContent = text;
    list.append(item);
    return item;
  }

  // 34) Create a button and attach a click event.
  function task34CreateDynamicButton(
    container,
    text = "Click me",
    callback = () => {},
  ) {
    const button = container.ownerDocument.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.addEventListener("click", callback);
    container.append(button);
    return button;
  }

  // 35) Create a div containing a title and paragraph.
  function task35CreateTextCard(
    container,
    titleText = "Title",
    bodyText = "Paragraph",
  ) {
    const documentRef = container.ownerDocument;
    const div = documentRef.createElement("div");
    const title = documentRef.createElement("h3");
    const paragraph = documentRef.createElement("p");
    title.textContent = titleText;
    paragraph.textContent = bodyText;
    div.append(title, paragraph);
    container.append(div);
    return div;
  }

  // 36) Insert a text input before another element.
  function task36InsertInputBefore(referenceElement, placeholder = "Type here") {
    const input = referenceElement.ownerDocument.createElement("input");
    input.type = "text";
    input.placeholder = placeholder;
    referenceElement.before(input);
    return input;
  }

  // 37) Prepend an element.
  function task37PrependElement(container, text = "First element") {
    const element = container.ownerDocument.createElement("div");
    element.textContent = text;
    container.prepend(element);
    return element;
  }

  // 38) Notification that disappears after three seconds.
  function task38CreateNotification(
    container,
    text = "Saved successfully",
    delay = 3000,
  ) {
    const notification = container.ownerDocument.createElement("div");
    notification.className = "notification";
    notification.textContent = text;
    container.append(notification);
    setTimeout(() => notification.remove(), delay);
    return notification;
  }

  // 39) Card component: image, title, text, and button.
  function task39CreateCard(container, data) {
    const documentRef = container.ownerDocument;
    const card = documentRef.createElement("article");
    const image = documentRef.createElement("img");
    const title = documentRef.createElement("h3");
    const text = documentRef.createElement("p");
    const button = documentRef.createElement("button");

    card.className = "card";
    image.src = data.image;
    image.alt = data.title;
    title.textContent = data.title;
    text.textContent = data.text;
    button.type = "button";
    button.textContent = data.buttonText ?? "Read more";
    button.addEventListener("click", data.onClick ?? (() => {}));
    card.append(image, title, text, button);
    container.append(card);
    return card;
  }

  // 40) Deep clone an element and append it elsewhere.
  function task40CloneElement(element, destination) {
    const clone = element.cloneNode(true);
    destination.append(clone);
    return clone;
  }

  // =======================================================
  // F) Advanced DOM Manipulation — Tasks 41-50
  // =======================================================

  // 41) Dynamic to-do item with edit and delete buttons.
  function task41CreateTodoItem(list, text) {
    const documentRef = list.ownerDocument;
    const item = documentRef.createElement("li");
    const label = documentRef.createElement("span");
    const editButton = documentRef.createElement("button");
    const deleteButton = documentRef.createElement("button");

    label.textContent = text;
    editButton.type = "button";
    editButton.textContent = "Edit";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    editButton.addEventListener("click", () => {
      const editing = label.contentEditable === "true";
      label.contentEditable = String(!editing);
      editButton.textContent = editing ? "Edit" : "Save";
      if (!editing) label.focus();
    });
    deleteButton.addEventListener("click", () => item.remove());

    item.append(label, editButton, deleteButton);
    list.append(item);
    return item;
  }

  // 42) Live textarea character counter.
  function task42CreateCharacterCounter(textarea, counter) {
    const update = () => {
      counter.textContent = String(textarea.value.length);
    };
    textarea.addEventListener("input", update);
    update();
    return update;
  }

  // 43) Highlight only the selected li.
  function task43EnableSingleSelection(list, className = "selected") {
    const handler = (event) => {
      const selectedItem = event.target.closest("li");
      if (!selectedItem || !list.contains(selectedItem)) return;
      list.querySelectorAll("li").forEach((item) => {
        item.classList.toggle(className, item === selectedItem);
      });
    };
    list.addEventListener("click", handler);
    return handler;
  }

  // 44) Expand/collapse a dropdown.
  function task44CreateDropdownToggle(title, menu) {
    const handler = () => {
      menu.hidden = !menu.hidden;
      title.setAttribute("aria-expanded", String(!menu.hidden));
    };
    title.addEventListener("click", handler);
    return handler;
  }

  // 45) Dark/light mode switcher.
  function task45CreateThemeSwitcher(
    button,
    root = button.ownerDocument.documentElement,
  ) {
    const handler = () => {
      const dark = root.classList.toggle("dark");
      button.setAttribute("aria-pressed", String(dark));
      button.textContent = dark ? "Light mode" : "Dark mode";
    };
    button.addEventListener("click", handler);
    return handler;
  }

  // 46) Dynamic table from object data.
  function task46CreateTable(container, rows) {
    const documentRef = container.ownerDocument;
    const table = documentRef.createElement("table");
    if (rows.length === 0) {
      container.append(table);
      return table;
    }

    const columns = Object.keys(rows[0]);
    const thead = documentRef.createElement("thead");
    const headerRow = documentRef.createElement("tr");
    columns.forEach((column) => {
      const th = documentRef.createElement("th");
      th.textContent = column;
      headerRow.append(th);
    });
    thead.append(headerRow);

    const tbody = documentRef.createElement("tbody");
    rows.forEach((rowData) => {
      const row = documentRef.createElement("tr");
      columns.forEach((column) => {
        const cell = documentRef.createElement("td");
        cell.textContent = String(rowData[column] ?? "");
        row.append(cell);
      });
      tbody.append(row);
    });

    table.append(thead, tbody);
    container.append(table);
    return table;
  }

  // 47) Product list that shows selected details elsewhere.
  function task47CreateProductList(list, details, products) {
    list.replaceChildren();
    products.forEach((product) => {
      const button = list.ownerDocument.createElement("button");
      button.type = "button";
      button.textContent = product.name;
      button.addEventListener("click", () => {
        details.textContent = `${product.name} - ${product.price}`;
      });
      list.append(button);
    });
    return list;
  }

  // 48) Image carousel with next/previous controls.
  function task48CreateCarousel(image, previousButton, nextButton, sources) {
    let index = 0;
    const render = () => {
      image.src = sources[index];
      image.alt = `Slide ${index + 1}`;
    };
    previousButton.addEventListener("click", () => {
      index = (index - 1 + sources.length) % sources.length;
      render();
    });
    nextButton.addEventListener("click", () => {
      index = (index + 1) % sources.length;
      render();
    });
    render();
    return { render, getIndex: () => index };
  }

  // 49) Empty fields get a red border.
  function task49ValidateForm(form) {
    const fields = form.querySelectorAll("input, textarea, select");
    let valid = true;
    fields.forEach((field) => {
      const empty = field.value.trim() === "";
      field.style.borderColor = empty ? "red" : "";
      if (empty) valid = false;
    });
    return valid;
  }

  // 50) FAQ accordion.
  function task50CreateFAQAccordion(container, items) {
    container.replaceChildren();
    items.forEach((item) => {
      const section = container.ownerDocument.createElement("section");
      const question = container.ownerDocument.createElement("button");
      const answer = container.ownerDocument.createElement("p");
      question.type = "button";
      question.textContent = item.question;
      question.setAttribute("aria-expanded", "false");
      answer.textContent = item.answer;
      answer.hidden = true;
      question.addEventListener("click", () => {
        answer.hidden = !answer.hidden;
        question.setAttribute("aria-expanded", String(!answer.hidden));
      });
      section.append(question, answer);
      container.append(section);
    });
    return container;
  }

  // =======================================================
  // BONUS — Tasks 51-54
  // =======================================================

  // 51) Click counter.
  function task51CreateClickCounter(button, output) {
    let count = 0;
    button.addEventListener("click", () => {
      count += 1;
      output.textContent = String(count);
    });
    output.textContent = "0";
    return () => count;
  }

  // 52) Shopping list: add, strike-through, delete.
  function task52CreateShoppingList(input, addButton, list) {
    const addItem = () => {
      const text = input.value.trim();
      if (!text) return null;

      const item = list.ownerDocument.createElement("li");
      const label = list.ownerDocument.createElement("span");
      const deleteButton = list.ownerDocument.createElement("button");
      label.textContent = text;
      deleteButton.type = "button";
      deleteButton.textContent = "Delete";
      label.addEventListener("click", () => {
        label.style.textDecoration =
          label.style.textDecoration === "line-through"
            ? ""
            : "line-through";
      });
      deleteButton.addEventListener("click", () => item.remove());
      item.append(label, deleteButton);
      list.append(item);
      input.value = "";
      return item;
    };
    addButton.addEventListener("click", addItem);
    return addItem;
  }

  // 53) Animation with setInterval.
  function task53AnimateWithInterval(
    element,
    { distance = 200, step = 2, delay = 16 } = {},
  ) {
    let position = 0;
    const timer = setInterval(() => {
      position += step;
      element.style.transform = `translateX(${position}px)`;
      if (position >= distance) clearInterval(timer);
    }, delay);
    return timer;
  }

  // 54) Tabs: selected tab shows its panel and hides the rest.
  function task54CreateTabs(tabButtons, panels, activeClass = "active") {
    const activate = (name) => {
      tabButtons.forEach((button) => {
        const active = button.dataset.tab === name;
        button.classList.toggle(activeClass, active);
        button.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== name;
      });
    };
    tabButtons.forEach((button) => {
      button.addEventListener("click", () => activate(button.dataset.tab));
    });
    if (tabButtons[0]) activate(tabButtons[0].dataset.tab);
    return activate;
  }

  const solutions = {
    task01SelectH1ThreeWays,
    task02ChangeSecondParagraph,
    task03ColorItemsBlue,
    task04ReadUsername,
    task05BorderAllButtons,
    task06SelectFirstListItem,
    task07SelectByDataId,
    task08GetTagName,
    task09SetHeadingText,
    task10SetStrongHTML,
    task11SetButtonBackgroundOnLoad,
    task12SetParagraphFontSize,
    task13AddActiveClass,
    task14ToggleClass,
    task15HideElement,
    task16SetImageSource,
    task17AlertOnClick,
    task18ChangeDivColorOnClick,
    task19ImageHoverResize,
    task20LogInputOnKeyup,
    task21PreventFormReload,
    task22ColorClickedListItem,
    task23DisableAfterFirstClick,
    task24BoldOnDoubleClick,
    task25LogClickedTarget,
    task26TriggerOnEnter,
    task27GetButtonParent,
    task28GetListChildren,
    task29GetNextSibling,
    task30GetPreviousSibling,
    task31LogFamilyOnClick,
    task32NavigateToBody,
    task33AppendListItem,
    task34CreateDynamicButton,
    task35CreateTextCard,
    task36InsertInputBefore,
    task37PrependElement,
    task38CreateNotification,
    task39CreateCard,
    task40CloneElement,
    task41CreateTodoItem,
    task42CreateCharacterCounter,
    task43EnableSingleSelection,
    task44CreateDropdownToggle,
    task45CreateThemeSwitcher,
    task46CreateTable,
    task47CreateProductList,
    task48CreateCarousel,
    task49ValidateForm,
    task50CreateFAQAccordion,
    task51CreateClickCounter,
    task52CreateShoppingList,
    task53AnimateWithInterval,
    task54CreateTabs,
  };

  global.DOMSolutions = solutions;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = solutions;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
