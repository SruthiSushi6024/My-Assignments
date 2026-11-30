import {test,expect} from "@playwright/test";

test("CreateLead", async({page})=>{

   await page.goto("https://leaftaps.com/opentaps/control/main");
   await expect(page).toHaveURL(/opentaps/);
   await expect(page).toHaveTitle("Leaftaps - TestLeaf Automation Platform");
   
   let leafusername= page.getByRole("textbox",{name:"Username"});
   await (leafusername).fill("Demosalesmanager");
   await expect(leafusername).toHaveValue("Demosalesmanager");

   let userpassword = page.getByRole("textbox",{name:"Password"});
   await (userpassword).fill("crmsfa");
   await expect(userpassword).toHaveValue("crmsfa");

   await page.getByRole("button",{name:"Login"}).click();

   await page.getByRole("link",{name:"CRM/SFA"}).click();
   
   let leadspage = page.getByText("Leads",{exact:true});
   await expect(leadspage).toBeVisible();

   await(leadspage).click();
 
   let createlead = page.getByRole("link",{name:"Create Lead"});
   await expect(createlead).toBeVisible();

   await(createlead).click();

   await page.locator("#createLeadForm_companyName").fill("Testleaffirm");

   let Firstname = page.locator("#createLeadForm_firstName");

   await(Firstname).fill("Rakesh");

   await expect(Firstname).toHaveValue("Rakesh");

   let lastnamefield = page.locator("#createLeadForm_lastName");

   await lastnamefield.fill("Ramesh");

   await expect(lastnamefield).toHaveValue("Ramesh");

    await page.locator(".smallSubmitDisabled").click;






});
