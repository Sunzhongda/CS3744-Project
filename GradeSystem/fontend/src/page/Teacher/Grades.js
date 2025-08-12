import React, { useState, useEffect, useMemo } from "react";
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Form, Input, Button, Checkbox, Alert, Menu, notification, List, Avatar, Table, Drawer, Modal, Tag, Space, Select } from 'antd';
import { Link, useNavigate, useLocation } from "react-router-dom";
import Header from '../../commpont/TeacherHeader';
import TeacherMenu from '../../commpont/TeacherMenu';
import Footer from '../../commpont/Footer';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import '../../style.css';
import { back_url } from '../../commpont/util';

function Grades() {
  const { Column, ColumnGroup } = Table;

  const [examName, setExamName] = useState("");
  const [examNumber, setExamNumber] = useState();
  const [uid, setUid] = useState();
  const [gradesList, setGradesList] = useState([]);
  const [examList, setExamList] = useState([]);
  const [userList, setUserList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [edGradesNumber, setEdGradesNumber] = useState();
  const [edScore, setEdScore] = useState(0);

  const navigate = useNavigate();

  // 计算平均分数据
  const averageScoreData = useMemo(() => {
    // 按考试名称分组
    const examGroups = {};
    
    gradesList.forEach(grade => {
      const examName = grade.exam?.name || '未知考试';
      const score = Number(grade.score) || 0;
      
      if (!examGroups[examName]) {
        examGroups[examName] = {
          totalScore: 0,
          studentCount: 0,
          examName: examName
        };
      }
      
      examGroups[examName].totalScore += score;
      examGroups[examName].studentCount += 1;
    });
    
    // 计算平均分
    return Object.values(examGroups).map(group => ({
      examName: group.examName,
      averageScore: Number((group.totalScore / group.studentCount).toFixed(1)),
      studentCount: group.studentCount
    })).sort((a, b) => b.averageScore - a.averageScore);
  }, [gradesList]);

  const showModal = () => {
    setIsModalOpen(true);
  };

  // 转换时间
  function formatDate(isoString) {
    const date = new Date(isoString);
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    const formatter = new Intl.DateTimeFormat('zh-CN', options);
    return formatter.format(date);
  }

  function formatDate2(isoString) {
    const date = new Date(isoString);
    return date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate() + " " + date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds();
  }

  const openNotificationWithIcon = (type, title, text) => {
    notification[type]({
      message: title,
      description: text,
    });
  };

  // 新增保存
  const handleOk = async () => {
    if (examNumber !== "" && uid !== "") {
      var data = {
        "examNumber": examNumber,
        "uid": uid
      };
      const response = await fetch(back_url + "/grades", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      }).then(response => {
        return response.json();
      }).then(data => {
        if (data.code === 200) {
          openNotificationWithIcon('success', data.message);
          setIsModalOpen(false);
          setTimeout(function () { window.location.reload(); }, 1000);
        } else {
          openNotificationWithIcon('error', data.message);
        }
      })
        .catch(error => { console.log(error); });
    } else {
      openNotificationWithIcon('error', 'Add Tips', 'The Exam Name and Invigilator and Grades Student Name cannot be empty');
    }
  };

  // 打开修改框
  const showEditModal = (edGradesNumber, ededScore) => {
    setEdGradesNumber(edGradesNumber);
    setEdScore(ededScore);
    setIsEditModalOpen(true);
  };

  // 修改保存
  const handleEditOk = async () => {
    var data = {
      "gradesNumber": edGradesNumber,
      "score": edScore
    };
    const response = await fetch(back_url + "/grades/", {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }).then(response => {
      return response.json();
    }).then(data => {
      if (data.code === 200) {
        openNotificationWithIcon('success', data.message);
        setIsEditModalOpen(false);
        setTimeout(function () { window.location.reload(); }, 1000);
      } else {
        openNotificationWithIcon('error', data.message);
      }
    })
      .catch(error => { console.log(error); });
  };

  // 搜索
  const getSearch = async () => {
    var now_teacher = window.localStorage.getItem("now_teacher");
    now_teacher = JSON.parse(now_teacher);
    if (examName) {
      var data = {
        "examName": examName,
        "uid": now_teacher.uid
      };
      await fetch(back_url + "/grades/teacherFind", {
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
        "uid": now_teacher.uid,
      };
      await fetch(back_url + "/grades/teacher", {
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
    }
  }

  // 删除数据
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

  useEffect(async () => {
    var now_teacher = window.localStorage.getItem("now_teacher");
    now_teacher = JSON.parse(now_teacher);
    var data = {
      "uid": now_teacher.uid,
    };
    const response = await fetch(back_url + "/grades/teacher", {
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

    await fetch(back_url + "/exam/findUid", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }).then(response => {
      return response.json();
    }).then(data => {
      var now_exam_list = [];
      data.examList.forEach(element => {
        now_exam_list.push({ "label": element.name, "value": element.examNumber });
      });
      setExamList(now_exam_list);
    })
      .catch(error => { console.log(error); });

    await fetch(back_url + "/user", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(response => {
      return response.json();
    }).then(data => {
      var now_user_list = [];
      data.userList.forEach(element => {
        now_user_list.push({ "label": element.name, "value": element.uid });
      });
      setUserList(now_user_list);
    })
      .catch(error => { console.log(error); });

  }, []);

  return (
    <div>
      <Header />

      <div className="admin_body">
        <div>
          <TeacherMenu />
        </div>
        <div className="admin_main">
          <h2>Exam Grades Management</h2>
          
          {/* 平均分柱状图区域 */}
          <div className="chart_box" style={{ width: '100%', height: 300, margin: '20px 0' }}>
            <h3>Exam Average Score Statistics</h3>
            {averageScoreData.length > 0 ? (
              <ResponsiveContainer width="100%" height="80%">
                <BarChart
                  data={averageScoreData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="examName" />
                  <YAxis 
                    name="Score" 
                    domain={[0, 100]} 
                    tickFormatter={(value) => `${value}`} 
                  />
                  <Tooltip 
                    formatter={(value) => [`${value}`, 'Average Score']}
                    labelFormatter={(label) => `Exam: ${label}`}
                  />
                  <Legend />
                  <Bar 
                    dataKey="averageScore" 
                    name="Average Score" 
                    fill="#8884d8" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ textAlign: 'center', padding: '50px 0' }}>
                No grade data available for chart display
              </div>
            )}
          </div>

          <div className="search_box">
            <label>Exam Name:</label>
            <Input className="search_input" value={examName} onChange={(e) => { setExamName(e.target.value); }} />
            <Button type="primary" onClick={getSearch}>Search</Button>

            <div className="now_add_box">
              <Button type="primary" onClick={showModal}>
                + Add Student Grades
              </Button>
            </div>
          </div>

          <div className="table_box">
            <Table dataSource={gradesList}>
              <Column title="Exam Name" dataIndex="exam" key="exam" render={(exam) => exam.name} />
              <Column title="Exam Start Time" dataIndex="exam" key="exam" render={(exam) => formatDate(exam.startTime)} />
              <Column title="Exam End Time" dataIndex="exam" key="exam" render={(exam) => formatDate(exam.endTime)} />
              <Column title="Create Time" dataIndex="date" key="date" render={(date) => formatDate2(date)} />
              <Column title="Grades Student" dataIndex="user" key="name" render={(user) => user.name} />
              <Column title="Grades Score" dataIndex="score" key="score" render={(score) => score} />

              <Column
                title="Operations"
                key="action"
                render={(_, record) => (
                  <Space size="middle">
                    <Button type="link" onClick={(e) => { showEditModal(record.gradesNumber, record.score) }}>Grades Score</Button>
                    <Button type="link" onClick={(e) => { deleteData(record.gradesNumber) }}>Delete</Button>
                  </Space>
                )}
              />
            </Table>
          </div>
        </div>
      </div>

      {/* Add Modal */}
      <Modal title="Add Student Grades" open={isModalOpen} onOk={handleOk} onCancel={() => { setIsModalOpen(false); }}>
        <p>
          <label>Exam Name:</label>
          <Select
            className="input"
            onChange={(value) => {
              setExamNumber(value);
            }}
            options={examList}
          />
        </p>

        <p>
          <label>Grades Student Name:</label>
          <Select
            className="input"
            onChange={(value) => {
              setUid(value);
            }}
            options={userList}
          />
        </p>

      </Modal>

      {/* Edit Modal */}
      <Modal title="Edit Student Grades" open={isEditModalOpen} onOk={handleEditOk} onCancel={() => { setIsEditModalOpen(false); }}>
        <p>
          <label>Grades Score:</label>
          <Input className="input" value={edScore} onChange={(e) => { setEdScore(e.target.value); }} />
        </p>
      </Modal>

      <Footer />
    </div>
  );
}

export default Grades;