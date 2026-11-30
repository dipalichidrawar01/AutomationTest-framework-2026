import{Locator, Page}from"@playwright/test"
export class FormPage{
    readonly page:Page;
    readonly nameinput:Locator;
    readonly emailinput:Locator;
    readonly multiline:Locator;
    readonly fileupload:Locator
    readonly filehint:Locator

constructor(page:Page){
this.page =page
this.nameinput=page.getByTestId("input-text");
this.emailinput=page.getByTestId("input-email");
this.multiline=page.getByPlaceholder("Multi-line text");
this.fileupload=page.getByTestId("input-file");
this.filehint = page.locator("#file-hint");

}
async open(){
    await this.page.goto("index.html")
}

}

