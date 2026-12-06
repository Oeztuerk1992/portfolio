import type { TranslationKey } from "../data/translations";
import type { LanguageSwitcher } from "./language-switcher";

/** Simple check: text@text.text */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Minimum number of characters for the message. */
const MIN_MESSAGE_LENGTH = 10;

/** The three fields that are checked. */
type FieldName = "Name" | "Email" | "Message";

/**
 * Checks the contact form and shows error or status messages.
 */
export class ContactForm {
  private languageSwitcher: LanguageSwitcher;
  private form: HTMLFormElement;
  private nameInput: HTMLInputElement;
  private emailInput: HTMLInputElement;
  private messageInput: HTMLTextAreaElement;
  private status: HTMLElement;

  /**
   * @param languageSwitcher - Gives the texts in the current language.
   */
  constructor(languageSwitcher: LanguageSwitcher) {
    this.languageSwitcher = languageSwitcher;
    this.form = document.getElementById("contactForm") as HTMLFormElement;
    this.nameInput = document.getElementById("inputName") as HTMLInputElement;
    this.emailInput = document.getElementById("inputEmail") as HTMLInputElement;
    this.messageInput = document.getElementById("inputMessage") as HTMLTextAreaElement;
    this.status = document.getElementById("formStatus") as HTMLElement;
  }

  /**
   * Connects the submit event.
   */
  init(): void {
    this.form.addEventListener("submit", (event) => this.handleSubmit(event));
  }

  /**
   * Stops the page reload, checks all fields and shows the result.
   * @param event - The submit event.
   */
  private handleSubmit(event: SubmitEvent): void {
    event.preventDefault();
    this.showStatus("", "");
    if (this.isFormValid()) {
      this.showStatus("formSuccess", "success");
      this.form.reset();
    }
  }

  /**
   * Checks all three fields. Every field shows its own error.
   * @returns True if all fields are correct.
   */
  private isFormValid(): boolean {
    const isNameOk = this.updateFieldError("Name", this.isNameValid());
    const isEmailOk = this.updateFieldError("Email", this.isEmailValid());
    const isMessageOk = this.updateFieldError("Message", this.isMessageValid());
    return isNameOk && isEmailOk && isMessageOk;
  }

  /** @returns True if the name is not empty. */
  private isNameValid(): boolean {
    return this.nameInput.value.trim() !== "";
  }

  /** @returns True if the email looks like an email. */
  private isEmailValid(): boolean {
    return EMAIL_PATTERN.test(this.emailInput.value.trim());
  }

  /** @returns True if the message is long enough. */
  private isMessageValid(): boolean {
    return this.messageInput.value.trim().length >= MIN_MESSAGE_LENGTH;
  }

  /**
   * Shows or hides the error of one field.
   * Naming rule: field "Name" uses #inputName, #errorName and the text "formErrorName".
   * aria-invalid tells screen readers that the field is wrong.
   * @param fieldName - "Name", "Email" or "Message".
   * @param isValid - Result of the check.
   * @returns The same value as isValid.
   */
  private updateFieldError(fieldName: FieldName, isValid: boolean): boolean {
    const input = document.getElementById("input" + fieldName) as HTMLElement;
    const errorElement = document.getElementById("error" + fieldName) as HTMLElement;
    input.classList.toggle("invalid", !isValid);
    input.setAttribute("aria-invalid", String(!isValid));
    if (isValid) {
      errorElement.textContent = "";
    } else {
      errorElement.textContent = this.languageSwitcher.getText(("formError" + fieldName) as TranslationKey);
    }
    return isValid;
  }

  /**
   * Shows a status text under the button.
   * @param key - Text to show, or empty text to clear it.
   * @param type - "success", "failed" or empty text.
   */
  private showStatus(key: TranslationKey | "", type: string): void {
    this.status.className = "form-status " + type;
    if (key === "") {
      this.status.textContent = "";
    } else {
      this.status.textContent = this.languageSwitcher.getText(key);
    }
  }
}
