PUT YOUR DESIGN IMAGES IN THIS FOLDER
======================================
Supported formats: JPG, JPEG, PNG, WEBP, GIF

Steps:
1. Copy all your design images into this "designs" folder
2. Open index.html in VS Code
3. Find the section "PASTE YOUR OWN ITEMS BELOW THIS LINE"
4. For each image, add this block:

   <div class="design-item reveal" data-category="social">
     <img src="designs/YOUR-FILE-NAME.jpg" alt="Description" loading="lazy" />
     <div class="design-overlay">
       <div class="design-info">
         <h4>Your Design Title</h4>
         <span>Social Media</span>
       </div>
       <button class="design-zoom" aria-label="View full size">
         <i class="fa-solid fa-magnifying-glass-plus"></i>
       </button>
     </div>
   </div>

data-category options:
  social   = Social Media posts, stories
  poster   = Posters, flyers, banners
  branding = Logos, brand identity
  other    = Anything else
