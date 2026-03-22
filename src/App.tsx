import Header from './components/Header'
import './App.css'
import PageContainer from './container/PageContainer'
import RouteConfig from './config/RouteConfig'
import Loading from './components/Loading'


function App() {

  return (
    <div>
      <PageContainer>
        <Loading />
        < Header />
        <RouteConfig/>
      </PageContainer>
    </div>
  )
}

export default App
