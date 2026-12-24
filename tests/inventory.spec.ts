import {test, expect} from '@playwright/test';
import {LoginPage} from '../page/LoginPage';
import {InventoryPage} from '../page/InventoryPage';
import {priceToNumber} from '../helpers/price';
import connexion from '../data/connexion.json';

test('le sac coute moins de 50 $',{ tag: '@smoke' }, async ({page})=> {
    
        const loginPage = new LoginPage(page);
       
     

        await loginPage.goto();
        await loginPage.login(connexion[0].username, connexion[0].password);
        const inventoryPager = new InventoryPage(page);
        const text = await inventoryPager.text.textContent();
        const price = priceToNumber(text || '' );

        expect(price).toBeLessThan(50); // Vérifier que le prix est inférieur à 100
        console.log('Le prix du sac à dos:',price);
    });
        // Vérifier que le prix est correct

     //  vérifier le montant deSauce Labs Backpack 
                                                                                   
        
    //     // Ouvrir le panier
    //     await inventoryPage.openCart();

    //     // Cliquer sur le bouton de checkout
    //     await cartPage.checkout();

    //     await checkoutPage.fillInformation(uniqueName('Client'), uniqueLastName('Client'), randomPostalCode());
      
    //     await checkoutPage.finish();

    //     await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    //     await checkoutPage.completeHeaderCheck();

    // });
//});