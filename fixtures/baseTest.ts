import { test as base } from "@playwright/test";
import { FormPage } from "../pages/FormPage";

export const test = base.extend<{ form: FormPage }>({
  form: async ({ page }, use) => {
    const form = new FormPage(page);
    await form.open();
    await use(form);
  },
});

export { expect } from "@playwright/test";


//This file creates your own version of test that can automatically prepare a form (your Page Object, with the page already opened)
//  and hand it to each test.
//Quick self-check

// Can you answer these?

// Which line creates the Page Object? (new FormPage(page))
// Which line opens the application? (await form.open())
// Which line gives it to the test? (await use(form))