# Frontend Mentor - Gamer sign-up form solution

This is a solution to the [Gamer sign-up form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/gamer-sign-up-form). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Build a sign-up form for NEONCORE, a competitive-gaming network, and get it looking as close to the design as possible.

Most of the work is in the form's states. Every field validates, the password field has a strength meter and a show/hide button, and the submit button has loading and success states. Building all of that so it works for keyboard and screen reader users is the real practice here.

You can use any tools you like to help you complete the challenge. So if you've got something you'd like to practice, feel free to give it a go.

Your users should be able to:

- Fill in the form with a callsign, email, password, and password confirmation, and accept the terms
- Receive form validation messages if:
  - Any field is missed
  - The callsign is shorter than 3 characters, longer than 20, or uses anything other than letters, numbers, `_` or `-`
  - The email address is not formatted correctly
  - The password is shorter than 8 characters
  - The passwords don't match
  - The terms checkbox isn't ticked
- Show and hide each password with the eye button
- See a password strength meter update as they type
- See a loading state on the button while the form submits, then a success message
- Complete the form only using their keyboard
- Have inputs, hints, error messages, and the success message announced on their screen reader
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

The Operator ID readout beside the form on desktop is an optional extra. It mirrors what's happening in the form, so you can build it once the form itself works.

### Links

- Solution URL: [Github](https://github.com/EAguayodev/gamer-sign-up-form)
- Live Site URL: [Netlify](https://gamer-signup-form.netlify.app/)

## My process

### Starting the build

I started with the design tokens. I turned the style guide's neutrals, lime, red, amber and navy into CSS variables in `:root`, along with the two font families, so every component pulls from one source.

From there I built mobile first. I styled the 343px card at small sizes, then added a tablet layout at 768px and a desktop layout at 1024px. Most of the form was straightforward, but a few pieces took more thought:

- **Lime corner accents:** The top-left and bottom-right corners are `::before` and `::after` pseudo-elements on the card. At first they attached to the corners of the screen instead of the card. The fix was `position: relative` on the card so the corners had something to anchor to.
- **Icons inside the inputs:** Each input sits in an `.input-wrap`, with the tick and the eye toggle absolutely positioned on the right. The eye is a real `<button>` holding two images (eye and eye-off). I added right padding to the input so typed text never runs under the icons, and positioned the icons from the input's fixed height, because the hint text inside the wrapper made `top: 50%` land in the wrong place.
- **Desktop layout:** The page is a flex column, and `main` uses grid to center the content vertically. The brand column and the card are a 560px and 480px pair, and the heading scales with `clamp()` so it fits on laptops. The Operator ID status panel only shows on desktop, with a flexible connector line between each label and its status.
- **Success view:** The form and the success view share one grid cell. When the form completes, the form is hidden with `visibility` so the card never changes size, and the success view appears in exactly the same spot.

### Writing the JavaScript

Once the markup and styles were done, I wrote the validation myself, using one if/else block per field inside the submit handler. The script needed to:

- check the callsign, email, password, password confirmation and terms checkbox,
- show or clear error messages, red borders, alert icons and success ticks for each field,
- drive the Operator ID status panel (Pending, OK, Too short, Malformed, Mismatch, Required) and the `x/5 ready` counter,
- fill the password strength bars and label (weak, fair, good, strong),
- swap the form for the success view, and reset everything when "Continue to log in" is clicked.

My first version showed errors for the callsign but not for the email, and parts of it weren't behaving the way I expected.

### Working with Claude to finish the JavaScript

This is where I brought in Claude as a pair programmer. I shared my code, screenshots of the Figma design and my HTML, and asked it to explain what was going wrong and to keep my original structure instead of rewriting everything. Together we found:

- My `errorText[n]` indexes were off. The page only had four `.text-error` elements, because the password uses its own hint line, so messages were landing on the wrong fields.
- I was comparing elements to `""` instead of checking `.value` and `.checked`, so the confirm and terms checks could never fail.
- Setting `textContent` on the error `<small>` deleted the alert icon along with it, so each message now goes in its own `<span>`.
- `querySelector` only returns the first match, so every field was lighting up the callsign's tick. Each field now finds its own icons through its wrapper.
- My `.bar-1.weak` style rules were tied to one bar each, so only one bar colored in. Changing them to `.bar.weak`, `.bar.fair`, `.bar.good` and `.bar.strong` let the first N bars share the strength color.

I made the product decisions myself: the status wording for each row, how many bars light up at each strength (bar 1 red for weak, bars 1 and 2 amber for fair, bars 1 to 3 lime for good, all four lime for strong), the live error clearing, and the form resetting after the success screen. I used Claude to explain bugs, draft fixes and review my markup, then pasted the changes into my own file and tested each one in the browser.

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow

### What I learned

- Learnings that I gained throughout this challenge was updating the form bars and setting up the statements to reflect the colors password strengths.
- Undertstanding the setAttribute() for arias in the html for accessibility purposes allowing users to know when input is changed.
- Update the input values on the desktop to represent the status of the input field completons.
- For next challenges use ai assistants to help plan out some problems that can happen in the build process to prevent needing to go back and lose time to make alot of changes.

### Useful resources

- [geeksforgeeks](https://www.geeksforgeeks.org/css/css-to-put-icon-inside-an-input-element-in-a-form/) - This helped me for XYZ reason. I really liked this pattern and will use it going forward.
- [jshint](https://jshint.com/) - This is an amazing article which helped me finally understand XYZ. I'd recommend it to anyone still learning this concept.
- [validatehtml](https://validatehtml.com/) - This is an amazing article which helped me finally understand XYZ. I'd recommend it to anyone still learning this concept.

## Author

- Frontend Mentor - [@EAguayodev](https://www.frontendmentor.io/profile/EAguayodev)
