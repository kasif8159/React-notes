
// import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import './App.css';
import Practice from './Components/Practice';
import Registration from './Components/UseForm/Registration';
// import UseForm from './Components/UseForm/UseForm';


import { TodoWithJson } from './Components/Todo/TodoWithJson';
import CounterRedux from './Components/CounterRedux';
import ToolkitCounter from './Components/ReduxToolkit/ToolkitCounter';
// import Page404 from './Components/Page404';
// import NavBar from './Components/NavBar';
// import Home from './Components/Home';
// import About from './Components/About';
// import User from './Components/User';
// import Filter from './Components/Filter';
// import CntactUs from './Components/CntactUs';
// import Company from './Components/Company';
// import Channel from './Components/Channel';
// import Login from './Components/Login';

// import ListRendering from './Components/ListRendering';
// import Todo2 from './Components/Todo/Todo2';


// import Registerform from './Components/BasicForm/Registerform';
import Todo1 from './Components/Todo/Todo1';
// import ChildA from './Components/ContextApi/ChildA';
// import Child from './ChildToParent';
// import UseStateObject from './Components/UseState/UseStateObject';
// import UseStateArray from './Components/UseState/UseStateArray';
// import UseEffect from './Components/UseEffect/UseEffect';
// import ScreenWidth from './Components/UseEffect/ScreenWidth';
// import UseEffectDependency from './Components/UseEffect/UseEffectDependency'
// import FetchData from './Components/UseEffect/FetchData'
// import FetchData1 from './Components/UseEffect/FetchData1'
// import Useref from './Components/UseRef/Useref';
// import Uncontrol from './Components/UseRef/Uncontrol';
// import UseReducerA from './Components/UseReducer/UseReducerA';
// import UseReducerEg from './Components/UseReducer/UseReducerEg';
// import { createContext } from 'react';
// import ChildA from './Components/ContextApi/ChildA';
// import ComponenetA from './Components/useContextApi/ComponenetA';
// import Memo from './Components/Memo/Memo';
import UseMemo from './Components/Memo/UseMemo';
// import UseCallBack from './Components/UseCallBack/UseCallBack';
// import CustomHook from './Components/CustomHook/CustomHook';
// import CustomHook1 from './Components/CustomHook/CustomHook1';
// import AxiosTutorial from './Components/Axios/AxiosTutorial';
// import AxiosPost from './Components/Axios/AxiosPost';















//  see contextapi folder

// const myContext=createContext();
// const data1=createContext();  

// for useContextApi

// UseContext
// const data2=createContext();
// const data3=createContext();


function App() {

  //passing data from child to parent
  // const name1="Child";
  // const lName="Parent";

  // function getData(data){
  //   console.log(data);
  // }
  




  //   context api and useContextApi
  // const fName="kasif";
  // const lName="iqbal"  

  // redux toolkit tutorial

 

  return (
    <div className="App">

      {/* <Practice></Practice> */}

      {/* <Child getData={getData} name1={name1} lName={lName}></Child> */}

      {/* <ListRendering></ListRendering> */}

      {/* <UseStateObject></UseStateObject> */}
      {/* <UseStateArray></UseStateArray> */}
      {/* <UseEffect></UseEffect> */}
      {/* <ScreenWidth></ScreenWidth> */}
      {/* <UseEffectDependency></UseEffectDependency> */}
      {/* <FetchData></FetchData> */}
      {/* <FetchData1></FetchData1> */}
      {/* <Useref></Useref> */}
      {/* <Uncontrol></Uncontrol> */}
      {/* <UseReducerA></UseReducerA> */}
      {/* <UseReducerEg></UseReducerEg> */}

        {/* contextapi folder */}

     {/* <myContext.Provider value={fName}>
      <data1.Provider value={lName}>
    <ChildA></ChildA>
    </data1.Provider> 
    </myContext.Provider> */}

      {/*  useContextApi */}

      {/* <data2.Provider value={fName}>
      <data3.Provider value={lName}>
      <ComponenetA />
      </data3.Provider>

    </data2.Provider> */}

      {/* <Memo></Memo> */}
      <UseMemo></UseMemo>
      {/* <UseCallBack></UseCallBack> */}
      {/* <CustomHook></CustomHook>
    <CustomHook1></CustomHook1> */}
      {/* <AxiosTutorial></AxiosTutorial> */}
      {/* <AxiosPost></AxiosPost> */}
      {/* <Todo1></Todo1> */}
      {/* <Todo2></Todo2> */}
      {/* <Registerform></Registerform> */}

      {/* <TodoWithJson/> */}



      {/* <BrowserRouter>
        <NavBar></NavBar>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />

          <Route path='/about' element={<About />} />
          <Route path='/*' element={<Page404 />}/>
          <Route path='/user/:name' element={<User />} />
          <Route path='/*' element={<Navigate to="/" />} />
          <Route path='/filter' element={<Filter />} />
          <Route path='/contact' element={<CntactUs />}>
            <Route path='company' element={<Company />} />
            <Route path='channel' element={<Channel />} />
          </Route>
        </Routes>
      </BrowserRouter> */}

      {/* <UseForm></UseForm> */}
      {/* <Registration></Registration> */}

      {/* From here we start redux */}
      {/* <CounterRedux /> */}
      {/* <ToolkitCounter /> */}

     








    </div>
  );
}


export default App;
// export {myContext,data1};
// export {data2,data3};


