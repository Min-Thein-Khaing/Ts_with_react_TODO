import Container from "./components/Container"
import TodoInputForm from "./features/components/TodoInputForm"
import TodoList from "./features/components/TodoList"


function App() {

  return (
    <Container className="mt-10">
      <TodoInputForm />
      <TodoList />
    </Container>
  )
}

export default App
