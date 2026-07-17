import React, { useEffect, useState } from 'react'

export const TodoWithJson = () => {

  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  const [togle, setTogle] = useState(false);
  const [oldId, setOldId] = useState("");



  function fetchData() {
    fetch("http://localhost:8080/todoList").then((res) => {
      return res.json()
    }).then((resp) => {
      setList(resp)
    }).catch((err) => {
      console.log(err);
    })

  }

  function postData(data) {
    fetch("http://localhost:8080/todoList", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data)
    }).then((res) => {
      return res.json()
    }).then((resp) => {
      // console.log("resp", resp);
      fetchData();
      setTask("")

    })
      .catch((err) => {
        console.log(err);
      })

  }



  function deleteData(ID) {

    fetch(`http://localhost:8080/todoList/${ID}`, {

      method: "DELETE"

    }).then((resp) => {
      console.log("resp", resp);
      fetchData()
    }).catch((err) => {
      console.log(err);
    })

  }


  function uodateData(ID) {

    fetch(`http://localhost:8080/todoList/${ID}`).then((res) => {
      return res.json()
    }).then((resp) => {
      setTask(resp.task);
      setTogle(true);
      setOldId(ID)
    }).catch((err) => {
      console.log(err);
    })

  }


  function finalUpdate() {

    let ID = oldId;

    fetch(`http://localhost:8080/todoList/${ID}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ task: task })

    }).then((res) => {
      return res.json()
    }).then((resp) => {
      setTask("");
      setTogle(false)
      fetchData()
      console.log("222", resp);
    }).catch((e) => {
      console.log(e);
    })

  }

  function checkUpdate(ID) {

    let newCheck = {
      checked: true,
      time: ""


    }
    fetch(`http://localhost:8080/todoList/${ID}`).then((res) => {
      return res.json()
    }).then((resp) => {

      newCheck = {
        checked: !resp.checked,
        time: new Date().toLocaleTimeString()
      }
    }).catch((err) => {
      console.log(err);
    }).finally(() => {
      fetch(`http://localhost:8080/todoList/${ID}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(newCheck)
      }).then((res) => {
        return res.json()
      }).then((resp) => {
        fetchData()
        // console.log("r8888", resp);
      }).catch((err) => {
        console.log(err);
      })
    })

  }



  useEffect(() => {
    fetchData()
  }, [])







  function addfnc() {

    const data = {
      task: task,
      time: "",
      checked: false,
      update: false,
    }

    postData(data)
  }


  function checkfnc(ID) {

    checkUpdate(ID)

  }

  function updatefnc(ID) {


    uodateData(ID)



  }

  function deletefnc(ID) {

    deleteData(ID)

  }



  return (

    <>


      <div>

        <input type="text" placeholder='Enter Your Task' onChange={(e) => setTask(e.target.value)} value={task} />

        {
          togle ? <button onClick={finalUpdate}>Update</button> : <button className='btn btn-success' onClick={addfnc}>Add Task</button>
        }

      </div>


      <div>

        {
          list && list.map((val, ind) => {
            console.log(val, "bb");
            return (
              <div key={ind} style={{ color: "white", display: "flex", justifyContent: "space-around", alignItems: "center" }} >
                <input type="checkbox" checked={val.checked} onChange={() => checkfnc(val.id)} />

                <h3 style={{ color: "black" }}>{val.task}</h3>
                <span style={{ color: "black" }} >{val.checked}</span>

                {
                  val.checked ? <span style={{ color: "black" }}>{val.time}</span> : null
                }


                <button onClick={() => updatefnc(val.id)}>Update</button>


                <button onClick={() => deletefnc(val.id)}>Delete</button>


              </div>
            )
          })
        }

      </div>


    </>

  )
}
