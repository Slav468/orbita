import { g as getHash, d as dataMediaQueries, s as slideDown, a as setHash, b as slideUp, c as slideToggle, f as formValidate, e as formatNumericInput, h as formatNumber } from "./button.min.js";
import "./slider.min.js";
import "./popup.min.js";
import "./watcher.min.js";
import "./checkbox.min.js";
import "./section.min.js";
/* empty css         */
import "./common.min.js";
function tabs() {
  const tabs2 = document.querySelectorAll("[data-fls-tabs]");
  let tabsActiveHash = [];
  if (tabs2.length > 0) {
    const hash = getHash();
    if (hash && hash.startsWith("tab-")) {
      tabsActiveHash = hash.replace("tab-", "").split("-");
    }
    tabs2.forEach((tabsBlock, index) => {
      tabsBlock.classList.add("--tab-init");
      tabsBlock.setAttribute("data-fls-tabs-index", index);
      tabsBlock.addEventListener("click", setTabsAction);
      initTabs(tabsBlock);
    });
    let mdQueriesArray = dataMediaQueries(tabs2, "flsTabs");
    if (mdQueriesArray && mdQueriesArray.length) {
      mdQueriesArray.forEach((mdQueriesItem) => {
        mdQueriesItem.matchMedia.addEventListener("change", function() {
          setTitlePosition(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
        });
        setTitlePosition(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
      });
    }
  }
  function setTitlePosition(tabsMediaArray, matchMedia) {
    tabsMediaArray.forEach((tabsMediaItem) => {
      tabsMediaItem = tabsMediaItem.item;
      let tabsTitles = tabsMediaItem.querySelector("[data-fls-tabs-titles]");
      let tabsTitleItems = tabsMediaItem.querySelectorAll("[data-fls-tabs-title]");
      let tabsContent = tabsMediaItem.querySelector("[data-fls-tabs-body]");
      let tabsContentItems = tabsMediaItem.querySelectorAll("[data-fls-tabs-item]");
      tabsTitleItems = Array.from(tabsTitleItems).filter((item) => item.closest("[data-fls-tabs]") === tabsMediaItem);
      tabsContentItems = Array.from(tabsContentItems).filter((item) => item.closest("[data-fls-tabs]") === tabsMediaItem);
      tabsContentItems.forEach((tabsContentItem, index) => {
        if (matchMedia.matches) {
          tabsContent.append(tabsTitleItems[index]);
          tabsContent.append(tabsContentItem);
          tabsMediaItem.classList.add("--tab-spoller");
        } else {
          tabsTitles.append(tabsTitleItems[index]);
          tabsMediaItem.classList.remove("--tab-spoller");
        }
      });
    });
  }
  function initTabs(tabsBlock) {
    let tabsTitles = tabsBlock.querySelectorAll("[data-fls-tabs-titles]>*");
    let tabsContent = tabsBlock.querySelectorAll("[data-fls-tabs-body]>*");
    const tabsBlockIndex = tabsBlock.dataset.flsTabsIndex;
    const tabsActiveHashBlock = tabsActiveHash[0] == tabsBlockIndex;
    if (tabsActiveHashBlock) {
      const tabsActiveTitle = tabsBlock.querySelector("[data-fls-tabs-titles]>.--tab-active");
      tabsActiveTitle ? tabsActiveTitle.classList.remove("--tab-active") : null;
    }
    if (tabsContent.length) {
      tabsContent.forEach((tabsContentItem, index) => {
        tabsTitles[index].setAttribute("data-fls-tabs-title", "");
        tabsContentItem.setAttribute("data-fls-tabs-item", "");
        if (tabsActiveHashBlock && index == tabsActiveHash[1]) {
          tabsTitles[index].classList.add("--tab-active");
        }
        tabsContentItem.hidden = !tabsTitles[index].classList.contains("--tab-active");
      });
    }
  }
  function setTabsStatus(tabsBlock) {
    let tabsTitles = tabsBlock.querySelectorAll("[data-fls-tabs-title]");
    let tabsContent = tabsBlock.querySelectorAll("[data-fls-tabs-item]");
    const tabsBlockIndex = tabsBlock.dataset.flsTabsIndex;
    function isTabsAnamate(tabsBlock2) {
      if (tabsBlock2.hasAttribute("data-fls-tabs-animate")) {
        return tabsBlock2.dataset.flsTabsAnimate > 0 ? Number(tabsBlock2.dataset.flsTabsAnimate) : 500;
      }
    }
    const tabsBlockAnimate = isTabsAnamate(tabsBlock);
    if (tabsContent.length > 0) {
      const isHash = tabsBlock.hasAttribute("data-fls-tabs-hash");
      tabsContent = Array.from(tabsContent).filter((item) => item.closest("[data-fls-tabs]") === tabsBlock);
      tabsTitles = Array.from(tabsTitles).filter((item) => item.closest("[data-fls-tabs]") === tabsBlock);
      tabsContent.forEach((tabsContentItem, index) => {
        if (tabsTitles[index].classList.contains("--tab-active")) {
          if (tabsBlockAnimate) {
            slideDown(tabsContentItem, tabsBlockAnimate);
          } else {
            tabsContentItem.hidden = false;
          }
          if (isHash && !tabsContentItem.closest(".popup")) {
            setHash(`tab-${tabsBlockIndex}-${index}`);
          }
        } else {
          if (tabsBlockAnimate) {
            slideUp(tabsContentItem, tabsBlockAnimate);
          } else {
            tabsContentItem.hidden = true;
          }
        }
      });
    }
  }
  function setTabsAction(e) {
    const el = e.target;
    if (el.closest("[data-fls-tabs-title]")) {
      const tabTitle = el.closest("[data-fls-tabs-title]");
      const tabsBlock = tabTitle.closest("[data-fls-tabs]");
      if (!tabTitle.classList.contains("--tab-active") && !tabsBlock.querySelector(".--slide")) {
        let tabActiveTitle = tabsBlock.querySelectorAll("[data-fls-tabs-title].--tab-active");
        tabActiveTitle.length ? tabActiveTitle = Array.from(tabActiveTitle).filter((item) => item.closest("[data-fls-tabs]") === tabsBlock) : null;
        tabActiveTitle.length ? tabActiveTitle[0].classList.remove("--tab-active") : null;
        tabTitle.classList.add("--tab-active");
        setTabsStatus(tabsBlock);
      }
      e.preventDefault();
    }
  }
}
window.addEventListener("load", tabs);
class SelectInstance {
  constructor({ id, originalSelect, root }) {
    this.id = id;
    this.original = originalSelect;
    this.root = root;
    this.item = null;
    this.body = null;
    this.optionsBox = null;
    this.init();
  }
  init() {
    this.buildDOM();
    this.cacheElements();
    this.bindEvents();
    this.update();
  }
  buildDOM() {
    const { selectClasses } = this.root;
    const selectItem = document.createElement("div");
    selectItem.classList.add(selectClasses.classSelect);
    this.original.parentNode.insertBefore(selectItem, this.original);
    selectItem.appendChild(this.original);
    this.original.hidden = true;
    if (this.root.getSelectPlaceholder(this.original)) {
      this.original.dataset.placeholder = this.root.getSelectPlaceholder(
        this.original
      ).value;
      if (this.root.getSelectPlaceholder(this.original).label.show) {
        const labelText = this.root.getSelectPlaceholder(this.original).label.text || this.root.getSelectPlaceholder(this.original).value;
        selectItem.insertAdjacentHTML(
          "afterbegin",
          `<span class="${selectClasses.classSelectLabel}">${labelText}</span>`
        );
      }
    }
    selectItem.insertAdjacentHTML(
      "beforeend",
      `<div class="${selectClasses.classSelectBody}">
                <div hidden class="${selectClasses.classSelectOptions}"></div>
            </div>`
    );
    selectItem.dataset.flsSelectId = this.original.dataset.flsSelectId;
    if (this.original.dataset.flsSelectModif) {
      selectItem.classList.add(
        `select--${this.original.dataset.flsSelectModif}`
      );
    }
    if (this.original.multiple) {
      selectItem.classList.add(selectClasses.classSelectMultiple);
    }
    if (this.original.hasAttribute("data-fls-select-checkbox") && this.original.multiple) {
      selectItem.classList.add(selectClasses.classSelectCheckBox);
    }
    this.original.dataset.flsSelectSpeed = this.original.dataset.flsSelectSpeed || this.root.config.speed;
    this.root.config.speed = +this.original.dataset.flsSelectSpeed;
    this.item = selectItem;
  }
  cacheElements() {
    const { selectClasses } = this.root;
    this.body = this.item.querySelector(
      this.root.getSelectClass(selectClasses.classSelectBody)
    );
    this.optionsBox = this.item.querySelector(
      this.root.getSelectClass(selectClasses.classSelectOptions)
    );
  }
  bindEvents() {
    const _this = this;
    this.original.addEventListener("change", function(e) {
      _this.root.selectChange(e);
    });
  }
  update() {
    this.root.setSelectTitleValue(this.item, this.original);
    this.root.setOptions(this.item, this.original);
    this.root.selectDisabled(this.item, this.original);
    if (this.original.hasAttribute("data-fls-select-search")) {
      this.root.searchActions(this.item);
    }
    if (this.original.hasAttribute("data-fls-select-open")) {
      this.open();
    }
  }
  open() {
    this.root.selectAction(this.item);
  }
  close() {
    this.root.selectСlose(this.item);
  }
  toggle() {
    if (this.item.classList.contains(this.root.selectClasses.classSelectOpen)) {
      this.close();
    } else {
      this.open();
    }
  }
  setValue(value) {
    this.original.value = value;
    this.update();
    this.root.setSelectChange(this.original);
  }
  get value() {
    return this.original.value;
  }
}
class SelectConstructor {
  constructor(props, data = null) {
    let defaultConfig = {
      init: true,
      speed: 150
    };
    this.config = Object.assign(defaultConfig, props);
    this.selectClasses = {
      classSelect: "select",
      classSelectBody: "select__body",
      classSelectTitle: "select__title",
      classSelectValue: "select__value",
      classSelectLabel: "select__label",
      classSelectInput: "select__input",
      classSelectText: "select__text",
      classSelectLink: "select__link",
      classSelectOptions: "select__options",
      classSelectOptionsScroll: "select__scroll",
      classSelectOption: "select__option",
      classSelectContent: "select__content",
      classSelectRow: "select__row",
      classSelectData: "select__asset",
      classSelectDisabled: "--select-disabled",
      classSelectTag: "--select-tag",
      classSelectOpen: "--select-open",
      classSelectActive: "--select-active",
      classSelectFocus: "--select-focus",
      classSelectMultiple: "--select-multiple",
      classSelectCheckBox: "--select-checkbox",
      classSelectOptionSelected: "--select-selected",
      classSelectPseudoLabel: "--select-pseudo-label"
    };
    this._this = this;
    this.instances = /* @__PURE__ */ new Map();
    if (this.config.init) {
      const selectItems = data ? document.querySelectorAll(data) : document.querySelectorAll("select[data-fls-select]");
      if (selectItems.length) {
        this.selectsInit(selectItems);
      }
    }
  }
  // =======================
  // Вспомогательные методы
  // =======================
  getSelectClass(className) {
    return `.${className}`;
  }
  getSelectElement(selectItem, className) {
    return {
      originalSelect: selectItem.querySelector("select"),
      selectElement: selectItem.querySelector(this.getSelectClass(className))
    };
  }
  // =======================
  // Инициализация
  // =======================
  selectsInit(selectItems) {
    selectItems.forEach((originalSelect, index) => {
      this.selectInit(originalSelect, index + 1);
    });
    document.addEventListener(
      "click",
      (function(e) {
        this.selectsActions(e);
      }).bind(this)
    );
    document.addEventListener(
      "keydown",
      (function(e) {
        this.selectsActions(e);
      }).bind(this)
    );
    document.addEventListener(
      "focusin",
      (function(e) {
        this.selectsActions(e);
      }).bind(this)
    );
    document.addEventListener(
      "focusout",
      (function(e) {
        this.selectsActions(e);
      }).bind(this)
    );
  }
  selectInit(originalSelect, index) {
    if (!originalSelect.options.length) return;
    originalSelect.dataset.flsSelectId = index;
    const instance = new SelectInstance({
      id: index,
      originalSelect,
      root: this
    });
    this.instances.set(index, instance);
  }
  // =======================
  // Обработчики событий
  // =======================
  selectsActions(e) {
    const t = e.target;
    const type = e.type;
    const isSelect = t.closest(
      this.getSelectClass(this.selectClasses.classSelect)
    );
    const isTag = t.closest(
      this.getSelectClass(this.selectClasses.classSelectTag)
    );
    if (!isSelect && !isTag) return this.selectsСlose();
    const selectItem = isSelect || document.querySelector(
      `.${this.selectClasses.classSelect}[data-fls-select-id="${isTag.dataset.flsSelectId}"]`
    );
    const originalSelect = this.getSelectElement(selectItem).originalSelect;
    if (originalSelect.disabled) return;
    if (type === "click") {
      const tag = t.closest(
        this.getSelectClass(this.selectClasses.classSelectTag)
      );
      const title = t.closest(
        this.getSelectClass(this.selectClasses.classSelectTitle)
      );
      const option = t.closest(
        this.getSelectClass(this.selectClasses.classSelectOption)
      );
      if (tag) {
        const optionItem = document.querySelector(
          `.${this.selectClasses.classSelect}[data-fls-select-id="${tag.dataset.flsSelectId}"] .select__option[data-fls-select-value="${tag.dataset.flsSelectValue}"]`
        );
        this.optionAction(selectItem, originalSelect, optionItem);
      } else if (title) {
        this.selectAction(selectItem);
      } else if (option) {
        this.optionAction(selectItem, originalSelect, option);
      }
    } else if (type === "focusin" || type === "focusout") {
      if (isSelect)
        selectItem.classList.toggle(
          this.selectClasses.classSelectFocus,
          type === "focusin"
        );
    } else if (type === "keydown" && e.code === "Escape") {
      this.selectsСlose();
    }
  }
  selectsСlose(selectOneGroup) {
    const selectsGroup = selectOneGroup ? selectOneGroup : document;
    const selectActiveItems = selectsGroup.querySelectorAll(
      `${this.getSelectClass(this.selectClasses.classSelect)}${this.getSelectClass(this.selectClasses.classSelectOpen)}`
    );
    if (selectActiveItems.length) {
      selectActiveItems.forEach((selectActiveItem) => {
        this.selectСlose(selectActiveItem);
      });
    }
  }
  selectСlose(selectItem) {
    const originalSelect = this.getSelectElement(selectItem).originalSelect;
    const selectOptions = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectOptions
    ).selectElement;
    if (!selectOptions.classList.contains("_slide")) {
      selectItem.classList.remove(this.selectClasses.classSelectOpen);
      slideUp(selectOptions, originalSelect.dataset.flsSelectSpeed);
      setTimeout(() => {
        selectItem.style.zIndex = "";
      }, originalSelect.dataset.flsSelectSpeed);
    }
  }
  selectAction(selectItem) {
    const originalSelect = this.getSelectElement(selectItem).originalSelect;
    const selectOptions = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectOptions
    ).selectElement;
    const selectOpenzIndex = originalSelect.dataset.flsSelectZIndex ? originalSelect.dataset.flsSelectZIndex : 3;
    this.setOptionsPosition(selectItem);
    if (originalSelect.closest("[data-fls-select-one]")) {
      const selectOneGroup = originalSelect.closest("[data-fls-select-one]");
      this.selectsСlose(selectOneGroup);
    }
    setTimeout(() => {
      if (!selectOptions.classList.contains("--slide")) {
        selectItem.classList.toggle(this.selectClasses.classSelectOpen);
        slideToggle(selectOptions, originalSelect.dataset.flsSelectSpeed);
        if (selectItem.classList.contains(this.selectClasses.classSelectOpen)) {
          selectItem.style.zIndex = selectOpenzIndex;
        } else {
          setTimeout(() => {
            selectItem.style.zIndex = "";
          }, originalSelect.dataset.flsSelectSpeed);
        }
      }
    }, 0);
  }
  // =======================
  // Заголовок селекта
  // =======================
  setSelectTitleValue(selectItem, originalSelect) {
    const selectItemBody = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectBody
    ).selectElement;
    const selectItemTitle = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectTitle
    ).selectElement;
    if (selectItemTitle) selectItemTitle.remove();
    selectItemBody.insertAdjacentHTML(
      "afterbegin",
      this.getSelectTitleValue(selectItem, originalSelect)
    );
    if (originalSelect.hasAttribute("data-fls-select-search")) {
      this.searchActions(selectItem);
    }
  }
  getSelectTitleValue(selectItem, originalSelect) {
    let selectTitleValue = this.getSelectedOptionsData(originalSelect, 2).html;
    if (originalSelect.multiple && originalSelect.hasAttribute("data-fls-select-tags")) {
      selectTitleValue = this.getSelectedOptionsData(originalSelect).elements.map(
        (option) => `<span role="button" data-fls-select-id="${selectItem.dataset.flsSelectId}" data-fls-select-value="${option.value}" class="--select-tag">${this.getSelectElementContent(option)}</span>`
      ).join("");
      if (originalSelect.dataset.flsSelectTags && document.querySelector(originalSelect.dataset.flsSelectTags)) {
        document.querySelector(originalSelect.dataset.flsSelectTags).innerHTML = selectTitleValue;
        if (originalSelect.hasAttribute("data-fls-select-search"))
          selectTitleValue = false;
      }
    }
    selectTitleValue = selectTitleValue.length ? selectTitleValue : originalSelect.dataset.flsSelectPlaceholder || "";
    if (!originalSelect.hasAttribute("data-fls-select-tags")) {
      selectTitleValue = selectTitleValue ? selectTitleValue.map((item) => item.replace(/"/g, "&quot;")) : "";
    }
    let pseudoAttribute = "";
    let pseudoAttributeClass = "";
    if (originalSelect.hasAttribute("data-fls-select-pseudo-label")) {
      pseudoAttribute = originalSelect.dataset.flsSelectPseudoLabel ? ` data-fls-select-pseudo-label="${originalSelect.dataset.flsSelectPseudoLabel}"` : ` data-fls-select-pseudo-label="Заповніть атрибут"`;
      pseudoAttributeClass = ` ${this.selectClasses.classSelectPseudoLabel}`;
    }
    this.getSelectedOptionsData(originalSelect).values.length ? selectItem.classList.add(this.selectClasses.classSelectActive) : selectItem.classList.remove(this.selectClasses.classSelectActive);
    if (originalSelect.hasAttribute("data-fls-select-search")) {
      return `<div class="${this.selectClasses.classSelectTitle}"><span${pseudoAttribute} class="${this.selectClasses.classSelectValue}"><input autocomplete="off" type="text" placeholder="${selectTitleValue}" data-fls-select-placeholder="${selectTitleValue}" class="${this.selectClasses.classSelectInput}"></span></div>`;
    } else {
      const customClass = this.getSelectedOptionsData(originalSelect).elements.length && this.getSelectedOptionsData(originalSelect).elements[0].dataset.flsSelectClass ? ` ${this.getSelectedOptionsData(originalSelect).elements[0].dataset.flsSelectClass}` : "";
      return `<button type="button" class="${this.selectClasses.classSelectTitle}"><span${pseudoAttribute} class="${this.selectClasses.classSelectValue}${pseudoAttributeClass}"><span class="${this.selectClasses.classSelectContent}${customClass}">${selectTitleValue}</span></span></button>`;
    }
  }
  getSelectElementContent(selectOption) {
    const selectOptionData = selectOption.dataset.flsSelectAsset ? `${selectOption.dataset.flsSelectAsset}` : "";
    const selectOptionDataHTML = selectOptionData.indexOf("img") >= 0 ? `<img src="${selectOptionData}" alt="">` : selectOptionData;
    let selectOptionContentHTML = ``;
    selectOptionContentHTML += selectOptionData ? `<span class="${this.selectClasses.classSelectRow}">` : "";
    selectOptionContentHTML += selectOptionData ? `<span class="${this.selectClasses.classSelectData}">` : "";
    selectOptionContentHTML += selectOptionData ? selectOptionDataHTML : "";
    selectOptionContentHTML += selectOptionData ? `</span>` : "";
    selectOptionContentHTML += selectOptionData ? `<span class="${this.selectClasses.classSelectText}">` : "";
    selectOptionContentHTML += selectOption.textContent;
    selectOptionContentHTML += selectOptionData ? `</span>` : "";
    selectOptionContentHTML += selectOptionData ? `</span>` : "";
    return selectOptionContentHTML;
  }
  getSelectPlaceholder(originalSelect) {
    const selectPlaceholder = Array.from(originalSelect.options).find(
      (option) => !option.value
    );
    if (selectPlaceholder) {
      return {
        value: selectPlaceholder.textContent,
        show: selectPlaceholder.hasAttribute("data-fls-select-show"),
        label: {
          show: selectPlaceholder.hasAttribute("data-fls-select-label"),
          text: selectPlaceholder.dataset.flsSelectLabel
        }
      };
    }
  }
  getSelectedOptionsData(originalSelect, type) {
    let selectedOptions = [];
    if (originalSelect.multiple) {
      selectedOptions = Array.from(originalSelect.options).filter((option) => option.value).filter((option) => option.selected);
    } else {
      selectedOptions.push(
        originalSelect.options[originalSelect.selectedIndex]
      );
    }
    return {
      elements: selectedOptions.map((option) => option),
      values: selectedOptions.filter((option) => option.value).map((option) => option.value),
      html: selectedOptions.map(
        (option) => this.getSelectElementContent(option)
      )
    };
  }
  // =======================
  // Опции
  // =======================
  getOptions(originalSelect) {
    const selectOptionsScroll = originalSelect.hasAttribute(
      "data-fls-select-scroll"
    ) ? `` : "";
    +originalSelect.dataset.flsSelectScroll ? +originalSelect.dataset.flsSelectScroll : null;
    let selectOptions = Array.from(originalSelect.options);
    if (selectOptions.length > 0) {
      let selectOptionsHTML = ``;
      if (this.getSelectPlaceholder(originalSelect) && !this.getSelectPlaceholder(originalSelect).show || originalSelect.multiple) {
        selectOptions = selectOptions.filter((option) => option.value);
      }
      selectOptionsHTML += `<div ${selectOptionsScroll} ${""} class="${this.selectClasses.classSelectOptionsScroll}">`;
      selectOptions.forEach((selectOption) => {
        selectOptionsHTML += this.getOption(selectOption, originalSelect);
      });
      selectOptionsHTML += `</div>`;
      return selectOptionsHTML;
    }
  }
  getOption(selectOption, originalSelect) {
    const selectOptionSelected = selectOption.selected && originalSelect.multiple ? ` ${this.selectClasses.classSelectOptionSelected}` : "";
    const selectOptionHide = selectOption.selected && !originalSelect.hasAttribute("data-fls-select-show-selected") && !originalSelect.multiple ? `hidden` : ``;
    const selectOptionClass = selectOption.dataset.flsSelectClass ? ` ${selectOption.dataset.flsSelectClass}` : "";
    const selectOptionLink = selectOption.dataset.flsSelectHref ? selectOption.dataset.flsSelectHref : false;
    const selectOptionLinkTarget = selectOption.hasAttribute(
      "data-fls-select-href-blank"
    ) ? `target="_blank"` : "";
    let selectOptionHTML = ``;
    selectOptionHTML += selectOptionLink ? `<a ${selectOptionLinkTarget} ${selectOptionHide} href="${selectOptionLink}" data-fls-select-value="${selectOption.value}" class="${this.selectClasses.classSelectOption}${selectOptionClass}${selectOptionSelected}">` : `<button ${selectOptionHide} class="${this.selectClasses.classSelectOption}${selectOptionClass}${selectOptionSelected}" data-fls-select-value="${selectOption.value}" type="button">`;
    selectOptionHTML += this.getSelectElementContent(selectOption);
    selectOptionHTML += selectOptionLink ? `</a>` : `</button>`;
    return selectOptionHTML;
  }
  setOptions(selectItem, originalSelect) {
    const selectItemOptions = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectOptions
    ).selectElement;
    selectItemOptions.innerHTML = this.getOptions(originalSelect);
  }
  setOptionsPosition(selectItem) {
    const originalSelect = this.getSelectElement(selectItem).originalSelect;
    const selectOptions = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectOptions
    ).selectElement;
    const selectItemScroll = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectOptionsScroll
    ).selectElement;
    const customMaxHeightValue = +originalSelect.dataset.flsSelectScroll ? `${+originalSelect.dataset.flsSelectScroll}px` : ``;
    const selectOptionsPosMargin = +originalSelect.dataset.flsSelectOptionsMargin ? +originalSelect.dataset.flsSelectOptionsMargin : 10;
    if (!selectItem.classList.contains(this.selectClasses.classSelectOpen)) {
      selectOptions.hidden = false;
      const selectItemScrollHeight = selectItemScroll.offsetHeight ? selectItemScroll.offsetHeight : parseInt(
        window.getComputedStyle(selectItemScroll).getPropertyValue("max-height")
      );
      const selectOptionsHeight = selectOptions.offsetHeight > selectItemScrollHeight ? selectOptions.offsetHeight : selectItemScrollHeight + selectOptions.offsetHeight;
      const selectOptionsScrollHeight = selectOptionsHeight - selectItemScrollHeight;
      selectOptions.hidden = true;
      const selectItemHeight = selectItem.offsetHeight;
      const selectItemPos = selectItem.getBoundingClientRect().top;
      const selectItemTotal = selectItemPos + selectOptionsHeight + selectItemHeight + selectOptionsScrollHeight;
      const selectItemResult = window.innerHeight - (selectItemTotal + selectOptionsPosMargin);
      if (selectItemResult < 0) {
        const newMaxHeightValue = selectOptionsHeight + selectItemResult;
        if (newMaxHeightValue < 100) {
          selectItem.classList.add("select--show-top");
          selectItemScroll.style.maxHeight = selectItemPos < selectOptionsHeight ? `${selectItemPos - (selectOptionsHeight - selectItemPos)}px` : customMaxHeightValue;
        } else {
          selectItem.classList.remove("select--show-top");
          selectItemScroll.style.maxHeight = `${newMaxHeightValue}px`;
        }
      }
    } else {
      setTimeout(() => {
        selectItem.classList.remove("select--show-top");
        selectItemScroll.style.maxHeight = customMaxHeightValue;
      }, +originalSelect.dataset.flsSelectSpeed);
    }
  }
  // =======================
  // Выбор опции
  // =======================
  optionAction(selectItem, originalSelect, optionItem) {
    const optionsBox = selectItem.querySelector(
      this.getSelectClass(this.selectClasses.classSelectOptions)
    );
    if (optionsBox.classList.contains("--slide")) return;
    if (originalSelect.multiple) {
      optionItem.classList.toggle(this.selectClasses.classSelectOptionSelected);
      const selectedEls = this.getSelectedOptionsData(originalSelect).elements;
      for (const el of selectedEls) {
        el.removeAttribute("selected");
      }
      const selectedUI = selectItem.querySelectorAll(
        this.getSelectClass(this.selectClasses.classSelectOptionSelected)
      );
      for (const el of selectedUI) {
        const val = el.dataset.flsSelectValue;
        const opt = originalSelect.querySelector(`option[value="${val}"]`);
        if (opt) opt.setAttribute("selected", "selected");
      }
    } else {
      if (!originalSelect.hasAttribute("data-fls-select-show-selected")) {
        setTimeout(() => {
          const hiddenOpt = selectItem.querySelector(
            `${this.getSelectClass(this.selectClasses.classSelectOption)}[hidden]`
          );
          if (hiddenOpt) hiddenOpt.hidden = false;
          optionItem.hidden = true;
        }, this.config.speed);
      }
      originalSelect.value = optionItem.dataset.flsSelectValue || optionItem.textContent;
      this.selectAction(selectItem);
    }
    this.setSelectTitleValue(selectItem, originalSelect);
    this.setSelectChange(originalSelect);
  }
  // =======================
  // Изменение select
  // =======================
  selectChange(e) {
    const originalSelect = e.target;
    this.setSelectChange(originalSelect);
  }
  setSelectChange(originalSelect) {
    if (originalSelect.hasAttribute("data-fls-select-validate")) {
      formValidate.validateInput(originalSelect);
    }
    if (originalSelect.hasAttribute("data-fls-select-submit") && originalSelect.value) {
      let tempButton = document.createElement("button");
      tempButton.type = "submit";
      originalSelect.closest("form").append(tempButton);
      tempButton.click();
      tempButton.remove();
    }
    const selectItem = originalSelect.parentElement;
    this.selectCallback(selectItem, originalSelect);
    const event = new CustomEvent("fls-select:change", {
      detail: {
        id: originalSelect.dataset.flsSelectId,
        value: originalSelect.value,
        originalSelect,
        instance: this.instances.get(
          Number(originalSelect.dataset.flsSelectId)
        )
      }
    });
    originalSelect.dispatchEvent(event);
  }
  selectDisabled(selectItem, originalSelect) {
    if (originalSelect.disabled) {
      selectItem.classList.add(this.selectClasses.classSelectDisabled);
      this.getSelectElement(
        selectItem,
        this.selectClasses.classSelectTitle
      ).selectElement.disabled = true;
    } else {
      selectItem.classList.remove(this.selectClasses.classSelectDisabled);
      this.getSelectElement(
        selectItem,
        this.selectClasses.classSelectTitle
      ).selectElement.disabled = false;
    }
  }
  // Заглушка — сюда можно навесить кастомные коллбеки
  selectCallback(selectItem, originalSelect) {
  }
  // Поиск (оставлен как есть, можно дооптимизировать)
  searchActions(selectItem) {
    const selectInput = this.getSelectElement(
      selectItem,
      this.selectClasses.classSelectInput
    ).selectElement;
    if (!selectInput) return;
    const _this = this;
    selectInput.addEventListener("input", function() {
      const searchValue = selectInput.value.toLowerCase();
      const options = selectItem.querySelectorAll(
        _this.getSelectClass(_this.selectClasses.classSelectOption)
      );
      options.forEach((option) => {
        const text = option.textContent.toLowerCase();
        option.hidden = !text.includes(searchValue);
      });
    });
  }
}
if (typeof window !== "undefined") {
  window.addEventListener("load", () => {
    if (document.querySelector("select[data-fls-select]")) {
      window.flsSelect = new SelectConstructor({});
      window.flsSelectAPI = {
        get(id) {
          return window.flsSelect.instances.get(Number(id)) || null;
        },
        getBySelector(selector) {
          const el = document.querySelector(selector);
          if (!el) return null;
          const id = el.dataset.flsSelectId;
          return this.get(id);
        }
      };
    }
  });
}
class DynamicAdapt {
  constructor() {
    this.type = "max";
    this.init();
  }
  init() {
    this.objects = [];
    this.daClassname = "--dynamic";
    this.nodes = [...document.querySelectorAll("[data-fls-dynamic]")];
    this.nodes.forEach((node) => {
      const data = node.dataset.flsDynamic.trim();
      const dataArray = data.split(`,`);
      const object = {};
      object.element = node;
      object.parent = node.parentNode;
      object.destinationParent = dataArray[3] ? node.closest(dataArray[3].trim()) || document : document;
      dataArray[3] ? dataArray[3].trim() : null;
      const objectSelector = dataArray[0] ? dataArray[0].trim() : null;
      if (objectSelector) {
        const foundDestination = object.destinationParent.querySelector(objectSelector);
        if (foundDestination) {
          object.destination = foundDestination;
        }
      }
      object.breakpoint = dataArray[1] ? dataArray[1].trim() : `767.98`;
      object.place = dataArray[2] ? dataArray[2].trim() : `last`;
      object.index = this.indexInParent(object.parent, object.element);
      this.objects.push(object);
    });
    this.arraySort(this.objects);
    this.mediaQueries = this.objects.map(({ breakpoint }) => `(${this.type}-width: ${breakpoint / 16}em),${breakpoint}`).filter((item, index, self) => self.indexOf(item) === index);
    this.mediaQueries.forEach((media) => {
      const mediaSplit = media.split(",");
      const matchMedia = window.matchMedia(mediaSplit[0]);
      const mediaBreakpoint = mediaSplit[1];
      const objectsFilter = this.objects.filter(({ breakpoint }) => breakpoint === mediaBreakpoint);
      matchMedia.addEventListener("change", () => {
        this.mediaHandler(matchMedia, objectsFilter);
      });
      this.mediaHandler(matchMedia, objectsFilter);
    });
  }
  mediaHandler(matchMedia, objects) {
    if (matchMedia.matches) {
      objects.forEach((object) => {
        if (object.destination) {
          this.moveTo(object.place, object.element, object.destination);
        }
      });
    } else {
      objects.forEach(({ parent, element, index }) => {
        if (element.classList.contains(this.daClassname)) {
          this.moveBack(parent, element, index);
        }
      });
    }
  }
  moveTo(place, element, destination) {
    element.classList.add(this.daClassname);
    const index = place === "last" || place === "first" ? place : parseInt(place, 10);
    if (index === "last" || index >= destination.children.length) {
      destination.append(element);
    } else if (index === "first") {
      destination.prepend(element);
    } else {
      destination.children[index].before(element);
    }
  }
  moveBack(parent, element, index) {
    element.classList.remove(this.daClassname);
    if (parent.children[index] !== void 0) {
      parent.children[index].before(element);
    } else {
      parent.append(element);
    }
  }
  indexInParent(parent, element) {
    return [...parent.children].indexOf(element);
  }
  arraySort(arr) {
    if (this.type === "min") {
      arr.sort((a, b) => {
        if (a.breakpoint === b.breakpoint) {
          if (a.place === b.place) {
            return 0;
          }
          if (a.place === "first" || b.place === "last") {
            return -1;
          }
          if (a.place === "last" || b.place === "first") {
            return 1;
          }
          return 0;
        }
        return a.breakpoint - b.breakpoint;
      });
    } else {
      arr.sort((a, b) => {
        if (a.breakpoint === b.breakpoint) {
          if (a.place === b.place) {
            return 0;
          }
          if (a.place === "first" || b.place === "last") {
            return 1;
          }
          if (a.place === "last" || b.place === "first") {
            return -1;
          }
          return 0;
        }
        return b.breakpoint - a.breakpoint;
      });
      return;
    }
  }
}
if (document.querySelector("[data-fls-dynamic]")) {
  window.addEventListener("load", () => window.flsDynamic = new DynamicAdapt());
}
const marquee = () => {
  const $marqueeArray = document.querySelectorAll("[data-fls-marquee]");
  const ATTR_NAMES = {
    inner: "data-fls-marquee-inner",
    item: "data-fls-marquee-item"
  };
  if (!$marqueeArray.length) return;
  const { head } = document;
  const debounce = (delay, fn) => {
    let timerId;
    return (...args) => {
      if (timerId) {
        clearTimeout(timerId);
      }
      timerId = setTimeout(() => {
        fn(...args);
        timerId = null;
      }, delay);
    };
  };
  const onWindowWidthResize = (cb) => {
    if (!cb && !isFunction(cb)) return;
    let prevWidth = 0;
    const handleResize = () => {
      const currentWidth = window.innerWidth;
      if (prevWidth !== currentWidth) {
        prevWidth = currentWidth;
        cb();
      }
    };
    window.addEventListener("resize", debounce(50, handleResize));
    handleResize();
  };
  const buildMarquee = (marqueeNode) => {
    if (!marqueeNode) return;
    const $marquee = marqueeNode;
    const $childElements = $marquee.children;
    if (!$childElements.length) return;
    Array.from($childElements).forEach(
      ($childItem) => $childItem.setAttribute(ATTR_NAMES.item, "")
    );
    const htmlStructure = `<div ${ATTR_NAMES.inner}>${$marquee.innerHTML}</div>`;
    $marquee.innerHTML = htmlStructure;
  };
  const getElSize = ($el, isVertical) => {
    if (isVertical) return $el.offsetHeight;
    return $el.offsetWidth;
  };
  $marqueeArray.forEach(($wrapper) => {
    if (!$wrapper) return;
    buildMarquee($wrapper);
    const $marqueeInner = $wrapper.firstElementChild;
    let cacheArray = [];
    if (!$marqueeInner) return;
    const dataMarqueeSpace = parseFloat(
      $wrapper.getAttribute("data-fls-marquee-space")
    );
    const $items = $wrapper.querySelectorAll(`[${ATTR_NAMES.item}]`);
    const speed = parseFloat($wrapper.getAttribute("data-fls-marquee-speed")) / 10 || 100;
    const isMousePaused = $wrapper.hasAttribute("data-fls-marquee-pause");
    const direction = $wrapper.getAttribute("data-fls-marquee-direction");
    const isVertical = direction === "bottom" || direction === "top";
    const animName = `marqueeAnimation-${Math.floor(Math.random() * 1e7)}`;
    let spaceBetweenItem = parseFloat(
      window.getComputedStyle($items[0])?.getPropertyValue("margin-right")
    );
    let spaceBetween = spaceBetweenItem ? spaceBetweenItem : !isNaN(dataMarqueeSpace) ? dataMarqueeSpace : null;
    let startPosition = parseFloat($wrapper.getAttribute("data-fls-marquee-start")) || 0;
    let sumSize = 0;
    let firstScreenVisibleSize = 0;
    let initialSizeElements = 0;
    let initialElementsLength = $marqueeInner.children.length;
    let index = 0;
    let counterDuplicateElements = 0;
    const initEvents = () => {
      if (startPosition)
        $marqueeInner.addEventListener(
          "animationiteration",
          onChangeStartPosition
        );
      if (!isMousePaused) return;
      $marqueeInner.removeEventListener("mouseenter", onChangePaused);
      $marqueeInner.removeEventListener("mouseleave", onChangePaused);
      $marqueeInner.addEventListener("mouseenter", onChangePaused);
      $marqueeInner.addEventListener("mouseleave", onChangePaused);
    };
    const onChangeStartPosition = () => {
      startPosition = 0;
      $marqueeInner.removeEventListener(
        "animationiteration",
        onChangeStartPosition
      );
      onResize();
    };
    const setBaseStyles = (firstScreenVisibleSize2) => {
      let baseStyle = "display: flex; flex-wrap: nowrap;";
      if (isVertical) {
        baseStyle += `
				flex-direction: column;
				position: relative;
				will-change: transform;`;
        if (direction === "bottom") {
          baseStyle += `top: -${firstScreenVisibleSize2}px;`;
        }
      } else {
        baseStyle += `
				position: relative;
				will-change: transform;`;
        if (direction === "right") {
          baseStyle += `inset-inline-start: -${firstScreenVisibleSize2}px;;`;
        }
      }
      $marqueeInner.style.cssText = baseStyle;
    };
    const setdirectionAnim = (totalWidth) => {
      switch (direction) {
        case "right":
        case "bottom":
          return totalWidth;
        default:
          return -totalWidth;
      }
    };
    const animation = () => {
      const keyFrameCss = `@keyframes ${animName} {
					 0% {
						 transform: translate${isVertical ? "Y" : "X"}(${!isVertical && window.stateRtl ? -startPosition : startPosition}%);
					 }
					 100% {
						 transform: translate${isVertical ? "Y" : "X"}(${setdirectionAnim(
        !isVertical && window.stateRtl ? -firstScreenVisibleSize : firstScreenVisibleSize
      )}px);
					 }
				 }`;
      const $style = document.createElement("style");
      $style.classList.add(animName);
      $style.innerHTML = keyFrameCss;
      head.append($style);
      $marqueeInner.style.animation = `${animName} ${(firstScreenVisibleSize + startPosition * firstScreenVisibleSize / 100) / speed}s infinite linear`;
    };
    const addDublicateElements = () => {
      sumSize = firstScreenVisibleSize = initialSizeElements = counterDuplicateElements = index = 0;
      const $parentNodeWidth = getElSize($wrapper, isVertical);
      let $childrenEl = Array.from($marqueeInner.children);
      if (!$childrenEl.length) return;
      if (!cacheArray.length) {
        cacheArray = $childrenEl.map(($item) => $item);
      } else {
        $childrenEl = [...cacheArray];
      }
      $marqueeInner.style.display = "flex";
      if (isVertical) $marqueeInner.style.flexDirection = "column";
      $marqueeInner.innerHTML = "";
      $childrenEl.forEach(($item) => {
        $marqueeInner.append($item);
      });
      $childrenEl.forEach(($item) => {
        if (isVertical) {
          $item.style.marginBottom = `${spaceBetween}px`;
        } else {
          $item.style.marginRight = `${spaceBetween}px`;
          $item.style.flexShrink = 0;
        }
        const sizeEl = getElSize($item, isVertical);
        sumSize += sizeEl + spaceBetween;
        firstScreenVisibleSize += sizeEl + spaceBetween;
        initialSizeElements += sizeEl + spaceBetween;
        counterDuplicateElements += 1;
        return sizeEl;
      });
      const $multiplyWidth = $parentNodeWidth * 2 + initialSizeElements;
      for (; sumSize < $multiplyWidth; index += 1) {
        if (!$childrenEl[index]) index = 0;
        const $cloneNone = $childrenEl[index].cloneNode(true);
        const $lastElement = $marqueeInner.children[index];
        $marqueeInner.append($cloneNone);
        sumSize += getElSize($lastElement, isVertical) + spaceBetween;
        if (firstScreenVisibleSize < $parentNodeWidth || counterDuplicateElements % initialElementsLength !== 0) {
          counterDuplicateElements += 1;
          firstScreenVisibleSize += getElSize($lastElement, isVertical) + spaceBetween;
        }
      }
      setBaseStyles(firstScreenVisibleSize);
    };
    const correctSpaceBetween = () => {
      if (spaceBetweenItem) {
        $items.forEach(($item) => $item.style.removeProperty("margin-right"));
        spaceBetweenItem = parseFloat(
          window.getComputedStyle($items[0]).getPropertyValue("margin-right")
        );
        spaceBetween = spaceBetweenItem ? spaceBetweenItem : !isNaN(dataMarqueeSpace) ? dataMarqueeSpace : 30;
      }
    };
    const init = () => {
      correctSpaceBetween();
      addDublicateElements();
      animation();
      initEvents();
    };
    const onResize = () => {
      head.querySelector(`.${animName}`)?.remove();
      init();
    };
    const onChangePaused = (e) => {
      const { type, target } = e;
      target.style.animationPlayState = type === "mouseenter" ? "paused" : "running";
    };
    onWindowWidthResize(onResize);
  });
};
marquee();
if (document.querySelector(".price")) {
  const plans = document.querySelectorAll(".price-item");
  setListener(plans);
}
function setListener(plans) {
  for (let plan of plans) {
    plan.addEventListener("click", (e) => {
      const target = e.target;
      const button = target.closest("button");
      if (button) {
        const value = getButtonValue(button);
        getSelect(value);
      }
    });
  }
}
function getButtonValue(button) {
  const plainName = button.dataset.planValue;
  return plainName;
}
function getSelect(value) {
  const instance = window.flsSelectAPI.getBySelector("#banner-select");
  instance.setValue(value);
}
if (document.querySelector(".goods")) {
  const goods = document.querySelectorAll(".goods__list");
  if (goods) {
    for (let good of goods) {
      good.addEventListener("click", function(e) {
        const target = e.target;
        if (target.closest(".goods__button")) {
          target.closest(".goods__button").classList.toggle("active");
        }
      });
    }
  }
}
function initCircle() {
  const wrapper = document.querySelector(".circle");
  if (!wrapper) return;
  const bar = wrapper.querySelector(".bar");
  const percentEl = wrapper.querySelector(".percent");
  function applyProgress(percent) {
    wrapper.style.setProperty("--progress", percent);
    percentEl.textContent = `+${percent}%`;
  }
  function animateFromZero() {
    const target = Number(wrapper.dataset.progress) || 0;
    bar.style.transition = "none";
    applyProgress(0);
    requestAnimationFrame(() => {
      bar.style.transition = "stroke-dashoffset 1s cubic-bezier(0.16, 1, 0.3, 1)";
      applyProgress(target);
    });
  }
  animateFromZero();
  const observer = new MutationObserver(() => {
    const percent = Number(wrapper.dataset.progress) || 0;
    applyProgress(percent);
  });
  observer.observe(wrapper, {
    attributes: true,
    attributeFilter: ["data-progress"]
  });
}
function initPoints() {
  const list = document.querySelector(".data-points__list");
  if (!list) return;
  function render() {
    const total = Number(list.dataset.points) || 0;
    const active = Number(list.dataset.pointsActive) || 0;
    list.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const item = document.createElement("div");
      item.classList.add("data-points__item");
      list.appendChild(item);
    }
    const items = [...list.children];
    for (let i = 0; i < active; i++) {
      const index = items.length - 1 - i;
      setTimeout(() => {
        items[index].classList.add("active");
      }, i * 40);
    }
  }
  render();
  new MutationObserver(render).observe(list, {
    attributes: true,
    attributeFilter: ["data-points", "data-points-active"]
  });
}
function runWhenVisible(selector, callback) {
  const el = document.querySelector(selector);
  if (!el) return;
  const io = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        callback();
        observer.disconnect();
      }
    });
  });
  io.observe(el);
}
if (document.querySelector(".circle")) {
  runWhenVisible(".circle", initCircle);
}
if (document.querySelector(".data-points")) {
  runWhenVisible(".data-points", initPoints);
}
const RATE = {
  fulfillment: 3.5,
  seller: 5.5
};
const PRICE$1 = 15e3;
function calcProfit() {
  const select = document.querySelector("#data-select");
  const quantity = document.querySelector("#data-quantity");
  const salary = document.querySelector("#data-salary");
  const result = document.querySelector("#data-result");
  const progress = document.querySelector("#data-progress");
  const points = document.querySelector("#data-points");
  select.addEventListener("fls-select:change", (e) => {
    setResult(select, quantity, salary, result, progress, points);
  });
  quantity.addEventListener("change", (e) => {
    formatNumericInput(quantity);
    setResult(select, quantity, salary, result, progress, points);
  });
  salary.addEventListener("change", (e) => {
    formatNumericInput(salary);
    setResult(select, quantity, salary, result, progress, points);
  });
}
function getSelectValue(select) {
  return select.value;
}
function getInputValue(input) {
  return input.value;
}
function calculateCost(selectValue, quantityValue, salaryValue) {
  const cost = Number(quantityValue.replace(/\s+/g, "")) * RATE[selectValue] + Number(salaryValue.replace(/\s+/g, ""));
  return cost.toFixed();
}
function setCost(cost, result) {
  const formate = formatNumber(cost);
  result.textContent = `${formate} ₽`;
}
function setResult(select, quantity, salary, result, progress, points) {
  const selectValue = getSelectValue(select);
  const quantityValue = getInputValue(quantity);
  const salaryValue = getInputValue(salary);
  if (selectValue && quantityValue && salaryValue) {
    const cost = calculateCost(selectValue, quantityValue, salaryValue);
    const maxCost = (Number(salaryValue.replace(/\s+/g, "")) + Number(quantityValue.replace(/\s+/g, ""))) * 12;
    setPercent(maxCost, progress, points);
    setCost(cost, result);
  } else {
    progress.dataset.progress = 0;
    setCost(0, result);
  }
}
function setPercent(maxCost, progress, points) {
  const percent = (PRICE$1 / maxCost * 100).toFixed();
  if (percent > 100) {
    progress.dataset.progress = 0;
    points.dataset.pointsActive = 0;
    return;
  } else {
    setPoints(percent, points);
    progress.dataset.progress = `${100 - percent}`;
  }
}
function setPoints(percent, points) {
  console.log(percent);
  points.dataset.pointsActive = points.dataset.points - percent;
}
window.addEventListener("load", (e) => {
  if (document.querySelector("#data-select")) {
    calcProfit();
  }
});
const PRICE = {
  default: 0,
  base: 2990,
  extended: 5e3,
  max: 15e3
};
const COST = 299;
if (document.querySelector("#banner-form")) {
  initBanner();
}
function initBanner() {
  const bannerSelect = document.querySelector("#banner-select");
  const bannerInput = document.querySelector("#banner-input");
  const bannerValue = document.querySelector("#banner-value");
  bannerSelect.addEventListener("fls-select:change", (e) => {
    setBannerValue();
  });
  bannerInput.addEventListener("change", (e) => {
    formatNumericInput(bannerInput);
    setBannerValue();
  });
  function getInputValue2() {
    return bannerInput.value;
  }
  function getSelectValue2() {
    return bannerSelect.value;
  }
  function calculateCost2(valueSelect, valueInput) {
    const cost = PRICE[valueSelect] + Number(valueInput.replace(/\s+/g, "")) * COST;
    return cost.toFixed();
  }
  function setCost2(cost) {
    const formate = formatNumber(cost);
    bannerValue.value = `${formate} ₽`;
  }
  function setBannerValue() {
    const valueSelect = getSelectValue2();
    const valueInput = getInputValue2();
    if (valueSelect !== "default" && valueInput) {
      const cost = calculateCost2(valueSelect, valueInput);
      setCost2(cost);
    }
    if (valueSelect !== "default" && !valueInput) {
      setCost2(PRICE[valueSelect]);
    }
    if (valueSelect === "default") {
      setCost2(PRICE.default);
    }
  }
}
