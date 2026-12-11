
import{Builder, Browser } from 'selenium-webdriver'

// (async function helloSelenium() {
//   let driver = await new Builder().forBrowser(Browser.CHROME).build();

//   await driver.get('https://selenium.dev');

//   await driver.quit();
// })();

class Base{
    constructor()
    {
        this.driver = new Builder().forBrowser(Browser.CHROME).build();
    }

    async browserOpen(){
        await this.driver.get('https://selenum.dev');
    }

    async browserClose()
    {
        await this.driver.quit();
    }
}

