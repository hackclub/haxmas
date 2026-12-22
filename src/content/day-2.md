# (PCB) Printed Christmas Board Workshop



![img](https://cdn.hackclub.com/019c2571-01ab-7543-bc22-163cc5b27ec1/image.png)

**Prize: $10 PCB production grant + 1 snowflake**

## Index
- Setup EasyEDA
- Creating a Project in EasyEDA
- Schematic Editor
- PCB Editor (Setting Up Multicolor Silkscreen)
- Design Your Ornament
- Ordering the Board

---

## Set Up Accounts

Head over to [EasyEDA](https://easyeda.com/) and create an account if you haven’t already. EasyEDA is a web-based PCB design tool that supports multicolor silkscreen printing through JLCPCB and this is why we’ll be using it for our project.

![img](https://cdn.hackclub.com/019c2570-ddaf-78d7-8bac-f47c97ae932d/image.png)

	You’re free to use your preferred EDA software, though keep in mind that multicolor silkscreen may not be supported in all platforms. (There are some plugins for kicad but I have not tested them myself)


---

## Creating a Project

After creating an account and logging into EasyEDA, go to [https://pro.easyeda.com/](https://pro.easyeda.com/) and click **Use Online**, or directly visit [https://pro.easyeda.com/editor](https://pro.easyeda.com/editor).

![img](https://hc-cdn.hel1.your-objectstorage.com/s/v3/7422085c5002b520_image.png)


Next, go to `File -> New -> New Project`, name your project, and click **Save**.

![img](https://hc-cdn.hel1.your-objectstorage.com/s/v3/7ed34913b70af7a1_image.png)

![img](https://hc-cdn.hel1.your-objectstorage.com/s/v3/751c8699f76d2384_image.png)

Once saved, your project will automatically open. On the left sidebar, you’ll find both the schematic and PCB pages.

![img](https://hc-cdn.hel1.your-objectstorage.com/s/v3/1919f6db92d32eb3_image.png)

---

## Schematic Editor

Double-click **Schematic1** to open the schematic view.
![img](https://cdn.hackclub.com/019c2570-ff5f-7c5e-abff-f62abee5c200/image.png)
Here, you can place your symbols and components, which will later appear in the PCB editor when you update the PCB layout.

![img](https://cdn.hackclub.com/019c2571-0048-7b75-baba-91eb2ffbc521/image.png)

For the sake of simplicity in this tutorial, we’ll skip adding any components like LEDs and resistors. Instead, we’ll head straight to the PCB editor to design the ornament itself.

---

## PCB Editor

Double-click **PCB1** to open the PCB editor. You’ll see a blank canvas where you can design your PCB.

![img](https://cdn.hackclub.com/019c2570-e317-7de7-902d-27f93c59f69d/image.png)

![img](https://cdn.hackclub.com/019c2570-ee3d-7ca1-b3ba-74bce7e31af0/image.png)

On the right sidebar, open the **Layers** panel. There are many layers listed, but for this tutorial, we’ll focus on three main ones:
- Board Outline Layer  
- Top Silkscreen Layer  
- Bottom Silkscreen Layer  

**Board Outline Layer:** Defines the physical shape and size of your PCB, including any cutouts or slots. This layer tells the manufacturer exactly where to cut.

**Top Silkscreen Layer:** Prints component labels, decorations, or logos on the top of the board. For your ornament, this is where most of your visual design will appear.

**Bottom Silkscreen Layer:** Prints labels or designs on the underside of the PCB. Useful for double-sided decorations or additional visual elements.

![img](https://cdn.hackclub.com/019c2570-df20-798c-a310-9f6e7deae0bf/image.png)



### Designing the Ornament Shape

1. Select the **Board Outline Layer** from the right sidebar.  

![img](https://cdn.hackclub.com/019c2570-e902-752e-83e3-ad15936202eb/image.png)


2. From the top toolbar, choose the **Line Tool**. Click the dropdown and select **Circle**.  

![img](https://cdn.hackclub.com/019c2570-dbfd-7e26-8cc1-d92493c7f3fb/image.png)

3. Draw a large circle with a radius of **40 mm** to serve as the ornament’s main body. Simply click anywhere and then enter 40 for the radius and press enter.  

![img](https://cdn.hackclub.com/019c2570-d3c7-79d6-b10b-c21d09998e3b/image.png)


4. Create a smaller circle with a **5 mm** radius, this will form the hole at the top for hanging.  

![img](https://cdn.hackclub.com/019c2570-cf1b-7a5f-be38-43ee0c6b2efb/image.png)

5. Select both circles and align them horizontally. 

![img](https://cdn.hackclub.com/019c2570-e456-77c8-bd71-9ad9cbc919ec/image.png)

6. It will ask then you to select The Reference Object. Simply click on one of the circles

![img](https://cdn.hackclub.com/019c2570-d09f-7482-9871-1045c806ec12/image.png)

7. Move the smaller circle to move it slightly on the top edge of the larger circle. Hold Shift will moving it so that it only moves in one dimension.

![img](https://cdn.hackclub.com/019c2570-d27f-7ff1-bf55-ef6b508ee4f9/image.png)

Here's how it should look like after you move it

![img](https://cdn.hackclub.com/019c2570-d297-7c38-8f7a-8b2c9036936c/image.png)

It should NOT be like this

![img](https://cdn.hackclub.com/019c2570-d367-7ee3-b190-2c4c7e6c0a13/image.png)
![img](https://cdn.hackclub.com/019c2570-d66d-73a8-98c4-94b455d69551/image.png)



8. Now select both circles, go to `Edit -> Convert To -> Board Outline`.  

![img](https://cdn.hackclub.com/019c2570-d6dd-7893-8a51-1c91224edbd9/image.png)

It should look like this after you do this step

![img](https://cdn.hackclub.com/019c2570-cea9-70d9-9ed5-ef7de4412c02/image.png)

9. Next, create a **Slot Zone** with a **2 mm** radius.  

![img](https://cdn.hackclub.com/019c2570-cd30-798f-b663-9120e56d9aef/image.png)

![img](https://cdn.hackclub.com/019c2570-cb82-7653-a454-e8c6ff5414be/image.png)

10. Center the slot vertically by selecting both objects and choosing Horizontally Center.

![img](https://cdn.hackclub.com/019c2570-d17b-7fd9-810f-19aa88abc21b/image.png)


11. Hold **Shift** and drag the slot region up or down as needed until it’s well positioned and looks vertically centered inside the small circle.

![img](https://cdn.hackclub.com/019c2570-cf92-7d51-b394-2a31399fb1f3/image.png)

Click the **3D** button to preview your PCB. You should now see the 3D render of your ornament outline.

![img](https://cdn.hackclub.com/019c2570-e0ac-7be9-9ebf-b63cfa08c3f1/image.png)

![img](https://cdn.hackclub.com/019c2570-e02b-7e72-bb9c-15cdacf3e3bc/image.png)

---

## Adding Your Own Designs

Now lets head back into the PCB editor and add some cool designs 

![img](https://cdn.hackclub.com/019c2570-d22f-7fbb-bc88-70ca69d8bebe/image.png)

Before importing any artwork, let’s ensure that the **Multicolor Silkscreen** feature is enabled.

1. Go to **Settings -> PCB -> General**.  

![img](https://cdn.hackclub.com/019c2570-cd35-7172-876b-a723a6dca6c1/image.png)

2. Scroll down to find **Using JLC Color Silkscreen Technology**.  
3. Make sure it’s enabled, then click Confirm.

![img](https://cdn.hackclub.com/019c2570-cf2f-76d9-b904-3d91ed74e196/image.png)

Now you can add your own artwork:

1. Go to `File -> Import -> Image`.  

![img](https://cdn.hackclub.com/019c2570-cb03-77a3-ac3b-fd3f39cca469/image.png)

2. In the **Insert Image** dialog, check **Place Original Image**.  

![img](https://cdn.hackclub.com/019c2570-c852-7a91-8d5f-feb0533f013d/image.png)

3. If your image file is large, set the image size to under **90 mm** .you can always scale it later in the editor.  

**Tips:**  
- Use high-quality **300 PPI PNG or JPG** files for best results.  
- Avoid low-resolution images, as they may appear pixelated during printing.

Once imported, position the image wherever you’d like on the board. By default, it will appear on the **Top Silkscreen Layer**. Make sure to scale up your image so that it's background overflows out of the PCB.

Tip: You can hold shift while scaling to ensure it's ratio is consistent


![img](https://cdn.hackclub.com/019c2570-c8ea-7284-adb1-a2b9c75bcc84/image.png)

To preview how your PCB looks click on the 3D Preview again , select **Colorful Silkscreen** as the silkscreen technology under the PCB editor settings.

![img](https://cdn.hackclub.com/019c2570-d8cd-7e1a-b71b-deb53a7436b2/image.png)

This is how it should finally look

![img](https://cdn.hackclub.com/019c2570-c968-74bb-b895-258cd4bd8847/image.png)



If you’d like to add designs on the back of the PCB, simply:
1. Click the image you imported.  
2. In the **Properties** panel, change the **Layer** dropdown to **Bottom Silkscreen Layer**.  
3. Adjust placement as desired.

---
## Ordering the Board

Once you’re happy with your design, it’s time to generate the files and place your order.

1. In the PCB editor, Go on the top bar and click on the order PCB icon

![img](https://cdn.hackclub.com/019c256b-21f8-77b9-be2a-e23ac5f008f9/image.png)

You're going to get a bunch of dialogs, just continue and it will then take you over to JLC

2. You will see something like this on the order page 

![img](https://cdn.hackclub.com/019c256b-24a6-7858-8e4f-980b3da7296e/image.png)

3. Change your settings as shown

Under PCB Specifications change PCB Color to White and Surface Finish to ENIG
![img](https://cdn.hackclub.com/019c256c-8a38-7caa-9cdd-dbe5752f1086/image.png)

Then scroll down and open advanced options dropdown and select EasyEDA multi-color silkscreen as your Silkscreen Technology
![img](https://cdn.hackclub.com/019c256b-2220-7fa2-af72-dffdb3bd07cf/image.png)

After that just add it to your cart and you should be all set!

4. Click [here](https://u.easyeda.com/account/user/coupon/activating?uuid=aaf0cac0bd17447293ccde82d97bed9c) to claim a $10 coupon which you can use towards your board.

Make sure to activate the coupon!

![img](https://cdn.hackclub.com/019c256b-1b52-7d54-a936-c6093a235f2d/image.png)



---

## Submitting your project

1. Export your source files!

Go to file -> Save as -> Project Save as (Local) 
This should give a .epro file.

![img](https://cdn.hackclub.com/019c256b-0a46-7708-8663-9bffdf9e5fb8/image.png)

2. Create a GitHub repository and upload the .epro file


3. Head over to the [Submit Form](https://forms.hackclub.com/haxmas-day-2) and submit your project. (For the Playable URL you can just use your GitHub URL)


4. Now simply wait for a few days to get your grant! Once you get the grant you can order your PCB :D
