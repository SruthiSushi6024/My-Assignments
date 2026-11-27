import test from '@playwright/test';

test("verify the login", async({page})=>{

   await page.goto ("https://leaftaps.com/opentaps/control/main");
   await page.getByRole("textbox",{name:"Username"}).fill("Demosalesmanager");
   await page.getByRole("textbox",{name:"Password"}).fill("crmsfa");
   await page.getByRole("button",{name:"Login"}).click();

   await page.getByRole("link",{name:"CRM/SFA"}).click();
   await page.getByRole("link",{name:"Leads"}).click();
   await page.getByText("Leads",{exact:true}).click();
   await page.getByRole("link",{name:"Create Lead"}).click();
   await page.locator("#createLeadForm_companyName").fill("Testleaf");
   await page.locator("#createLeadForm_firstName").fill("Ramesh");
   await page.locator("#createLeadForm_lastName").fill("Suresh");
   await page.locator("#createLeadForm_dataSourceId").selectOption({value:"LEAD_CONFERENCE"});

   //await page.locator('[name="submitButton"]').click();




   await page.waitForTimeout(5000);
})