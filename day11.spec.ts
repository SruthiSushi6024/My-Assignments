import test from "@playwright/test";

test ("create new account",async({page})=> {

    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.getByRole("textbox", { name: "Username" }).fill("Demosalesmanager");
    await page.getByRole("textbox", { name: "Password" }).fill("crmsfa");
    await page.getByRole("button", { name: "Login" }).click();
    await page.getByRole("link",{ name:"CRM/SFA"}).click();

    await page.getByRole("link",{ name:"Accounts"}).click();
    await page.getByRole("link",{name:"Create Account"}).click();
    await page.locator("#accountName").fill("Testleaf Digital Solutions");
    await page.locator("#officeSiteName").fill(" Chennai Office");
    await page.locator('[name="parentPartyId"]').fill("TLACC20261101");
    await page.locator('[name="industryEnumId"]').selectOption({value:"IND_SOFTWARE"});
    await page.locator('[name="ownershipEnumId"]').selectOption({value:"OWN_PROPRIETOR"});
    await page.locator('[name="description"]').fill("Creat an account");
    await page.locator("#primaryPhoneNumber").fill("04440012345");
    await page.locator('[name="generalCity"]').fill("Chennai");
    await page.locator("#generalCountryGeoId").selectOption({value:"IND"});
    await page.locator('[name="generalStateProvinceGeoId"]').selectOption({value:"IN-TN"});
    await page.locator(".smallSubmitDisabled").click;




});