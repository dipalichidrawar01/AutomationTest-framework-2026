//import { test, expect } from "@playwright/test";
import{test,expect} from '../fixtures/baseTest.ts'
import formData from "../test-data/formData.json"
import { FormPage } from "../pages/FormPage";

//Below code is used to open page each time , which is costly..so used fixture for one time and call before every test

// test.describe("Validate Elements", () => {
//   let form:FormPage;
//   test.beforeEach(async ({ page }) => {
//     form =new FormPage(page)
//     await form.open()
//   });

  test("Check Elements", { tag: "@smoke" }, async ({ form }) => {
   
    await form.nameinput.fill(formData.name);
    await expect(form.nameinput).toHaveValue(formData.name);
    console.log("name is:",formData.name)

    
    await form.emailinput.fill(formData.email);
    await expect(form.emailinput).toHaveValue(formData.email);
    console.log("name is:",formData.email)

    //*********Input text area**** */

   
    await form.multiline.fill(formData.textarea)
    await expect(form.multiline).toHaveValue(formData.textarea)
    console.log("Text area is:",formData.textarea)
  });

  test("Upload file",{tag:"@smoke"},async({form})=>{
   
     //await form.fileupload.setInputFiles(`tests/${formData.filename}`);
     console.log("Print file name" , formData.filename)
     await form.fileupload.setInputFiles(`test-data/uploads/${formData.filename}`);
     await expect(form.filehint).toContainText(`Selected: ${formData.filename}`);
     console.log("Correct file is uploaded")
    

  })

  test()