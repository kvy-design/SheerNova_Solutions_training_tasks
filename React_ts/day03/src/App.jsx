import BookingForm from "./components/BookingForm"
import CharacterCounter from "./components/CharacterCounter"
import ColorPicker from "./components/ColorPicker"
import Counter from "./components/Counter"
import DarkMode from "./components/DarkMode"
import Poll from "./components/Poll"
import RegistrationValidate from "./components/RegistrationValidate"
import SerchFilter from "./components/SerchFilter"
import ShoppingList from "./components/ShoppingList"
import SortableList from "./components/SortableList"
import Stopwatch from "./components/Stopwatch"
import TagInput from "./components/TagInput"
import TemperatureConverter from "./components/TemperatureConverter"
import TodoList from "./components/TodoList"

function App() {

  return (
    <>
      <Counter/>
      <TodoList/>
      <RegistrationValidate/>
      <SerchFilter/>
      <ColorPicker/>
      <ShoppingList/>
      <Poll/>
      <TemperatureConverter/>
      <CharacterCounter/>
      <TagInput/>
      <SortableList/>
      <Stopwatch/>
      <BookingForm/>
      <DarkMode/>
    </>
  )
}

export default App
