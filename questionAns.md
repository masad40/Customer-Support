1.What is JSX, and why is it used?
ans:
JSX is a way to write HTML inside JavaScript.
It's used in React to make code simple and dynamic.

2.What is the difference between State and Props?
ans:
State – Data inside a component, can change.
Props – Data from outside, can’t change.

3.What is the useState hook, and how does it work?
ans:
useState is a React hook that lets you add state to a function component.
To store and update data like counters, inputs, etc.
It gives you two things:
1.A variable to store data
2.A function to update that data
const [count, setCount] = useState(0);

4.How can you share state between components in React?
ans:
o share state between components in React:
Lift the state up to their common parent, then
Pass the data using props.

5.How is event handling done in React?
ans:
In React, event handling is done using camelCase and functions.