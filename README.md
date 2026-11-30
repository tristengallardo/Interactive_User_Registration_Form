# Interactive User Registration Form
## Reflection Questions
### How did event.preventDefault() help in handling form submission?

Event.preventDefault() helped in handling form submission by prevent the pages from automatically refreshing once that registration form was clicked allowing for the information that was inputted to be checked.

### What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?

The difference between using HTML5 validation attributes and Javascript based validation is that HTML5 validation attributes check stuff like required fields, email format and minimum character length while javascript allows for us to create those messages that display if a error is present. We might use both in order to make the validating of the form easier and more user friendly to operate.

### Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?

I used localStorage to persist and retrieve the username with the options of localStorage.getItem() and localStorage.setItem(). A limitation of localStorage for storing sensitive data is that it shouldn't be used to do so since it can be accessed from the browser. 
### Describe a challenge you faced in implementing the real-time validation and how you solved it.

A challenge that I faced when implementing the real time validation was actually making sure that the error messages showed up when the user started to type in the given fields to show them what's wrong and needed from them. In order to solve this I used input event listeners.
### How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?

To ensure that custom error messages were user friendly and displayed at the appropriate times I amde sure that each input would have its own message so that users know exactly what to fix.