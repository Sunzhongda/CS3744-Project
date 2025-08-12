import React, { useState, useEffect, useRef } from "react";
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Form, Input, Button, Checkbox, Alert, Menu, notification, List, Avatar, Table, Drawer, Modal, Tag, Space, Select } from 'antd';
import { Link, useNavigate, useLocation } from "react-router-dom";
import * as d3 from 'd3';
import Header from '../commpont/Header';
import UserMenu from '../commpont/Menu';
import Footer from '../commpont/Footer';
import '../style.css';
import { back_url } from '../commpont/util';

function Reserved() {
  const { Column, ColumnGroup } = Table;
  const chartRef = useRef(null); 

  const [examName, setExamName] = useState("");
  const [examNumber, setExamNumber] = useState();
  const [uid, setUid] = useState();
  const [gradesList, setGradesList] = useState([]);
  const [examList, setExamList] = useState([]);
  const [userList, setUserList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [chartVisible, setChartVisible] = useState(false); 

  const navigate = useNavigate();

  function formatDate(isoString) {
    const date = new Date(isoString);
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    const formatter = new Intl.DateTimeFormat('zh-CN', options);
    return formatter.format(date);
  }

  function formatDate2(isoString) {
    const date = new Date(isoString);
    return `${date.getFullYear()}-${(date.getMonth() + 1)}-${date.getDate()} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
  }

  const openNotificationWithIcon = (type, title, text) => {
    notification[type]({
      message: title,
      description: text,
    });
  };

  const getSearch = async () => {
    var now_student = window.localStorage.getItem("now_student");
    now_student = JSON.parse(now_student);
    if (examName) {
      var data = {
        "examName": examName,
        "uid": now_student.uid
      };
      await fetch(back_url + "/grades/studentFind", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      }).then(response => {
        return response.json();
      }).then(data => {
        setGradesList(data.gradesList);
      })
        .catch(error => { console.log(error); });
    } else {
      var data = {
        "uid": now_student.uid,
      };
      const response = await fetch(back_url + "/grades/student", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      }).then(response => {
        return response.json();
      }).then(data => {
        console.log(data.gradesList);
        setGradesList(data.gradesList);
      })
        .catch(error => { console.log(error); });
    }
  }

  const deleteData = async (gradesNumber) => {
    var bl = window.confirm("Are you sure you want to delete this record?");
    if (bl) {
      var data = {
        "gradesNumber": gradesNumber
      };
      const response = await fetch(back_url + "/grades", {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      }).then(response => {
        return response.json();
      }).then(data => {
        if (data.code === 200) {
          openNotificationWithIcon('success', data.message);
          setTimeout(function () { window.location.reload(); }, 1000);
        } else {
          openNotificationWithIcon('error', data.message);
        }
      })
        .catch(error => { console.log(error); });
    }
  }

  const drawGradeChart = () => {
    if (gradesList.length === 0) {
      openNotificationWithIcon('info', 'Tips', 'There is no grade data available for display');
      return;
    }

    const sortedData = [...gradesList].sort((a, b) => b.score - a.score);
    
    setChartVisible(true);
    
    d3.select(chartRef.current).selectAll("*").remove();

    const margin = { top: 30, right: 30, bottom: 70, left: 60 };
    const width = 800 - margin.left - margin.right;
    const height = 500 - margin.top - margin.bottom;

    const svg = d3.select(chartRef.current)
      .append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleBand()
      .range([0, width])
      .domain(sortedData.map(d => d.exam.name))
      .padding(0.2);

    svg.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("transform", "translate(-10,0)rotate(-45)")
      .style("text-anchor", "end")
      .style("font-size", "12px");

    const y = d3.scaleLinear()
      .domain([0, d3.max(sortedData, d => d.score) + 10])
      .range([height, 0]);

    svg.append("g")
      .call(d3.axisLeft(y));

    svg.selectAll("rect")
      .data(sortedData)
      .enter()
      .append("rect")
      .attr("x", d => x(d.exam.name))
      .attr("y", d => y(d.score))
      .attr("width", x.bandwidth())
      .attr("height", d => height - y(d.score))
      .attr("fill", "#3498db")
      .on("mouseover", function (event, d) {
        d3.select(this).attr("fill", "#2980b9");
        
        svg.append("text")
          .attr("id", "tooltip")
          .attr("x", x(d.exam.name) + x.bandwidth() / 2)
          .attr("y", y(d.score) - 10)
          .attr("text-anchor", "middle")
          .attr("fill", "black")
          .attr("font-weight", "bold")
          .text(`Score: ${d.score}`);
      })
      .on("mouseout", function () {
        d3.select(this).attr("fill", "#3498db");
        d3.select("#tooltip").remove();
      });

    svg.append("text")
      .attr("x", (width / 2))
      .attr("y", 0 - (margin.top / 2))
      .attr("text-anchor", "middle")
      .style("font-size", "16px")
      .style("font-weight", "bold")
      .text("Examination score distribution map");

    svg.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", 0 - margin.left)
      .attr("x", 0 - (height / 2))
      .attr("dy", "1em")
      .style("text-anchor", "middle")
      .text("Grades");

    svg.append("text")
      .attr("y", height + margin.bottom - 10)
      .attr("x", width / 2)
      .attr("text-anchor", "middle")
      .text("");
  };

  useEffect(async () => {
    var now_student = window.localStorage.getItem("now_student");
    now_student = JSON.parse(now_student);
    var data = {
      "uid": now_student.uid,
    };
    const response = await fetch(back_url + "/grades/student", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }).then(response => {
      return response.json();
    }).then(data => {
      console.log(data.gradesList);
      setGradesList(data.gradesList);
    })
      .catch(error => { console.log(error); });

  }, []);

  return (
    <div>
      <Header />

      <div className="admin_body">
        <div>
          <UserMenu />
        </div>
        <div className="admin_main">
          <h2>Exam Grades Management</h2>
          
          <div className="search_box">
            <label>Exam Name:</label>
            <Input className="search_input" value={examName} onChange={(e) => { setExamName(e.target.value); }} />
            <Button type="primary" onClick={getSearch}>Search</Button>
            <Button 
              type="primary" 
              style={{ marginLeft: 10 }} 
              onClick={drawGradeChart}
              icon={<AppstoreOutlined />}
            >
              Show Grade Chart
            </Button>
          </div>

          {chartVisible && (
            <div className="chart_container" style={{ 
              marginTop: 20, 
              padding: 20, 
              border: '1px solid #e8e8e8', 
              borderRadius: 4,
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
            }}>
              <div ref={chartRef}></div>
            </div>
          )}

          <div className="table_box">
            <Table dataSource={gradesList}>
              <Column title="Exam Name" dataIndex="exam" key="exam" render={(exam) => exam.name} />
              <Column title="Exam Start Time" dataIndex="exam" key="exam" render={(exam) => formatDate(exam.startTime)} />
              <Column title="Exam End Time" dataIndex="exam" key="exam" render={(exam) => formatDate(exam.endTime)} />
              <Column title="Create Time" dataIndex="date" key="date" render={(date) => formatDate2(date)} />
              <Column title="Grades Score" dataIndex="score" key="score" render={(score) => score} />

            </Table>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Reserved;
