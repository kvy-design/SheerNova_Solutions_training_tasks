
import AutoFocus from './components/AutoFocus'
import CardGrid from './components/CardGrid'
import ClickOutside from './components/ClickOutside'
import DataFetcher from './components/DataFatcher'
import DebouncedSearch from './components/DebounceSearch'
import ImageCarousel from './components/ImageCarousel'
import LazyImage from './components/LazyImage'
import PreviousValue from './components/PreviousValue'
import ResponsiveNavbar from './components/ResponsiveNavbar'
import ScrollToTop from './components/ScrollToTop'
import StopWatch from './components/StopWatch'
import UserProfile from './components/UserProfiles'
import WindowSized from './components/WindowSized'

function App() {


  return (
    <>
      <ResponsiveNavbar/>
      <AutoFocus/>
      <ScrollToTop/>
      <DebouncedSearch/>
      <UserProfile/>
      <StopWatch/>
      <WindowSized/>
      <PreviousValue/>
      <DataFetcher/>
      <ImageCarousel/>
      <CardGrid/>
      <ClickOutside/>
      <LazyImage/>
    </>
  )
}

export default App
