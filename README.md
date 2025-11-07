
## Question Answer

#### Question 1 :What is JSX, and why is it used?

Answer 1 :JSX is a syntax used in React that lets you write HTML-like code inside JavaScript.  
Reason to use JSX---  
1.Makes UI code easier to read

2.Lets me write markup and logic together

3.React converts JSX into JavaScript behind the scenes

4.Helps create components faster and more cleanly



#### Question 2:   What is the difference between State and Props?

Answer 2 :  
Props:

1.Passed from parent to child

2.Read-only

3.Used to send data to components

4.Component cannot change its own props

State:

1.Managed inside the component

2.Can be changed with setState / useState

3,Used to handle dynamic data.
#### Question 3  :What is the useState hook, and how does it work?

Answer 3  
useState Hook:

useState is a React hook that lets us create and manage state in functional components.

working Process:

call useState(initialValue)

It returns:

1.a state value

2.a function to update that state
#### Question 4: How can you share state between components in React?

Answer 4:  
Lift State Up (most common):

1.Move the state to a common parent component

2.Pass data via props to child components

3.Pass functions to update the state

React Context API:

1.Used when many components need the same data

2.Avoids "props drilling"

State Management Libraries:

Redux, Zustand, Recoil → for large applications
#### Question 5  :How is event handling done in React?

Answer 5  
React handles events using camelCase event names and functions instead of strings.

