# React State Management

## About

This module introduces the idea of state in React components. State in React can be thought of as the present status of a component. It holds the answers to questions like: “has a user selected something?” or “what is the current input value of a form?”

As code, state is an object that reflects the current attributes or conditions of a component. We’ll learn how React manages component state with the use of helpful hooks like useState().

# React state

Think of state as the **present status** or condition of something. How you feel right now could be described as your mental state.

Similarly, **state in React can be thought of as the present status of a component**. It holds the answers to questions like “Has a user selected something?” or “What is the current input value of a form?”

As code, state reflects a component’s current attributes or conditions. **Any type of data can be put into state - strings, objects, arrays**, etc.

## Rendering state

1. Detect User interaction
2. Examine State
3. State change detected
4. Trigger re-render

Before a component renders for the first time, React examines its state. This initial state influences the component’s appearance and behavior, including any conditional UI elements that must be displayed based on that state.

Every time a user interacts with the component, React checks if these interactions have altered the state. If the state has changed, React re-renders the component to reflect those changes.

This ongoing cycle of checking the state, rendering the component, and updating the render with each state change is fundamental to how React components function.

## Changing state

It’s vital to understand that component state is managed by React.

This means you should never change state directly

In React, you use special functions to update the state. This helps React track when to update and show changes in your components.

Simply put, **never directly alter** the state of a component.

## Legacy State

The way we manage state has changed as React itself has evolved. Originally, state was handled with **class-based components**. Now, we use a more straightforward and efficient method called **hooks inside of function-based components**.

Hooks are special functions that let you hook into React features like state management in components.

## Creating State

State is created in a React component using the useState() hook. The useState() hook is a function that returns an array with two elements:

1. A state variable to hold your state data at the 0 index.
2. A state setter function that allows you to update that state value and trigger the re-render of a component at the 1 index.

♻️ Repeatable pattern: While you can technically name these anything you want, convention dictates that you name your state variable **stateVariable** and your state setter function **setStateVariable**. What we name the state variable is up to us, but it should reflect the data being stored and updated. In this case, **isDarkMode** is our state variable that holds the current state (like whether dark mode is on or off), and **setIsDarkMode** is a function that lets us change or set this state.

Using **set** as a prefix is a widely adopted convention in programming. It indicates that **this function sets or updates a variable**.'

This boolean state variable will manage the visibility of the dark mode. **State variables that are intended to hold a boolean value,** like a switch that can be either on or off, will typically begin with **is, has, can,** or other prefixes that imply a boolean value or state condition. This is a common naming convention that helps to clearly indicate the purpose and type of a variable, making your code more readable and understandable for other developers.

## useState() syntax

1. The current state.
2. The setter function is called to manipulate the state variable.
3. The useState() hook is used to declare a state variable.
4. The initial state of the state variable.
   const [1, 2] = 3(4)

## Building state in React applications

In React, deciding what to keep in state is important for your application’s functionality. Here are some key questions to help you figure out what should go into the state of a component:

**Data for rendering**: What information does the component need to show? For instance, if you’re making a to-do list app, the state might need to include the list of tasks.

**Data to monito**r: What information does the component need to track? This could be anything that changes over time or in response to user interactions, like whether a task is marked as done.

**Data to update**: What information will change within the component? Consider what needs to be dynamic, like adding a new task to your to-do list.

There are also some quick rules about what **not** to put in state:

**Contradictory state**: Avoid storing pieces of state that could disagree with one another, as this can lead to errors.

**Derived state**: If you’re making calculations or decisions based on state, you likely don’t also need to hold the result in state.

**Duplicated state**: It’s important to maintain a single source of truth for the state of your application.

## Types of data to store in state

The useState() hook in React is flexible and can accommodate any JavaScript data type. This allows us to manage and render dynamic content in many forms.

### Primitives

For straightforward data like a user’s name or a counter, state can be simple like a string, number, or boolean.
const [count, setCount] = useState(0);
const [name, setName] = useState('John Doe');

### Objects

When you have more complex related information, such as user details or a form, an object might be the most efficient way to store it.
const [user, setUser] = useState({
name: 'John Doe',
age: 25,
email: 'johnDoe@mail.com'
});

### Arrays

An array is ideal if you’re dealing with a list of items, like books in a library app. This is especially handy when working with data from APIs or in CRUD applications.

const [books, setBooks] = useState([
{
title: 'The Great Gatsby',
author: 'F. Scott Fitzgerald'
},
{
title: 'To Kill a Mockingbird',
author: 'Harper Lee'
}
]);

## Event listeners

React lets you respond to events using built-in event handlers. These event handlers are passed custom functions that will be invoked in response to specific user actions.

Conventionally, we attach a handle prefix to the name of event handler functions. Since these functions will eventually be responsible for toggling between the two modes, names like **handleDarkMode** and **handleLightMode** are fitting.

## Don’t invoke event handler functions

In React, handling events in the UI looks similar to how it’s done in HTML, but with a few key differences to keep in mind:

1. First, React events are always named using **camelCase: onClick, onSubmit, etc**.
   <br/>
2. Secondly, when you assign a function to an event handler in React, remember not to call the function directly. Since the JavaScript inside JSX brackets executes immediately during render, invoking the function when you pass it to the event handler will cause it to fire off without a click event!

**Instead, we only want to pass the function as a reference**, and React will call the function when the user clicks the element:

## Updating state

When state changes, the component (and its UI) in which that state changed is discarded, along with all of its children. All information not held in state (or by other hooks) is discarded. The new state is put into place, and data derived from state is recomputed. The UI for the component (and its children) is re-rendered, reflecting the changes that have been made to state.

🧠 While all of this happens very quickly, it is not instantaneous. It takes time for the setter function to do its work and actually change the state. Your changes will not take effect until the component is re-rendered.

The good news is that React takes care of this for you. After a setter function like setIsDarkMode() runs, React queues up a re-render, ensuring your UI mirrors the state changes without you having to intervene.

This behavior can be a potential pitfall as you learn to manage state. Since React does its best to remove the complexity of state changes, the rules aren’t as visible, but they’re still there. **A good example of this is that you can’t expect to be able to use the updated value of a state variable in a handler function.**

## State is immutable

Recall that state in React is immutable and should never be changed directly.

const handleDarkMode = () => {
console.log('Dark Mode!');
isDarkMode = true;
};

**React only knows to re-render after a setter function is called. When state is directly changed, React is left in the dark, which causes state to de-sync from the UI.**

## Update the event handlers on buttons

Normally, when you use **onClick={handleMode}**, you’re telling React to call the handleMode() function when the event occurs. **However, if you need to pass an argument to handleMode(), like 'dark' or 'light'**, you can’t just write **onClick={handleMode('dark')}**. This would call the function immediately when the component renders, not when the button is clicked.

**To ensure that handleMode() is called with an argument only after the click event**, we wrap it inside an anonymous function. **The arrow function () => doesn’t execute right away**; it only runs when the button is clicked.

## Working with arrays in state

So far, we’ve focused on updating a simple boolean value in the state. While toggling a boolean is straightforward and common, many real-world scenarios in React involve more complex state structures, **like objects and arrays**.

As applications become complex, **you’ll often find yourself managing these more robust data types**. Therefore, it’s important to understand how to update objects and arrays in state correctly.

### An array of objects

import { useState } from 'react';

const ExampleComponent = () => {
const [cats, setCats] = useState([
{ name: 'Myshka', breed: 'Ragdoll' },
{ name: 'Malta', breed: 'Turkish Angora' },
]);

const addCat = (newCat) => {
// spread current cats array and newCat object into a new array
const newCatsArray = [...cats, newCat];
// call state setter function with this new array
setCats(newCatsArray);
};

return (
<>
<button onClick = {() => addCat({name : "kira", breed: "ginger"})}>
Add Cat
</button>
</>
)
};

export default ExampleComponent

In this ExampleComponent, we’re working with a state variable named cats, which is initialized as an array containing objects. Each object represents a cat, with properties like its name and breed.

This setup is a common pattern in React applications, where you manage a list of items as an array in your state.

To simplify our example and focus on the state management aspect, we’re directly passing a new cat object to the addCat() function when the button is clicked.

In a more practical application, this data might come from a form input where users can add details of a new cat. However, we use hardcoded data here to demonstrate how the state updates with new items for our learning purposes.

Here’s how it works: Upon clicking the button, addCat() is called with a predefined cat object. **Inside addCat(), we use the spread operator ... to create a new array containing all the existing cats and the new one.**

**This method ensures we’re not modifying the original state directly but creating a brand new version of it shaped exactly how we want.** This is a key practice in state management in React, which ensures smooth and predictable state updates.

After setCats() is invoked, React will determine if it should re-render based on a comparison between the old value of state and the new value of state.

**If we didn’t make a new array to pass to setCats() and instead just pushed the object into state directly, both the old value and the new value would point to the same array in memory.** As a result, React would skip re-rendering, and the list of cats wouldn’t change for the user. As you can imagine, this mismatch between the state of the app and the information rendered to the user is a big problem!

This is why we need to maintain immutability. Instead of mutating the original array, we need to make a copy of the original array, make changes to that copy, and then replace the original with it!
