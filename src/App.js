import { useState, useRef, useEffect } from 'react';
import './style.css';
import Header from './Header';
import TodoEditor from './TodoEditor';
import TodoList from './TodoList';

const mockTodo = [
  {
    id: 0,
    isDone: true,
    content: '1. Java 기초 문법 및 객체지향 프로그래밍',
    createdDate: new Date().getTime(),
  },
  {
    id: 1,
    isDone: true,
    content: '2. MySQL & Oracle DB 설계 및 SQL 쿼리 실습',
    createdDate: new Date().getTime(),
  },
  {
    id: 2,
    isDone: true,
    content: '3. Spring Boot 컨트롤러·JPA·시큐리티 아키텍처',
    createdDate: new Date().getTime(),
  },
  {
    id: 3,
    isDone: false,
    content: '4. React 컴포넌트·Props·useState 상태 관리',
    createdDate: new Date().getTime(),
  },
  {
    id: 4,
    isDone: false,
    content: '5. TypeScript 정적 타입 시스템 및 React 심화',
    createdDate: new Date().getTime(),
  },
  {
    id: 5,
    isDone: false,
    content: '6. JSP/Servlet 및 웹 백엔드 구조 이해',
    createdDate: new Date().getTime(),
  },
  {
    id: 6,
    isDone: false,
    content: '7. Linux 서버 운영 및 명령어 기초',
    createdDate: new Date().getTime(),
  },
  {
    id: 7,
    isDone: false,
    content: '8. AWS 클라우드 인프라 구축 및 서비스 배포',
    createdDate: new Date().getTime(),
  },
  {
    id: 8,
    isDone: false,
    content: '9. Python 기반 데이터 분석 및 시각화',
    createdDate: new Date().getTime(),
  },
  {
    id: 9,
    isDone: false,
    content: '10. 머신러닝 & 딥러닝 모델링 및 AI 응용',
    createdDate: new Date().getTime(),
  },
];

const STORAGE_KEY = 'tchaikop_study';

function App() {
  const [todo, setTodo] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : mockTodo;
  });

  const idRef = useRef(
    todo.length > 0 ? Math.max(...todo.map((it) => it.id)) + 1 : 0
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todo));
  }, [todo]);

  const onCreate = (content) => {
    const newItem = {
      id: idRef.current,
      content,
      isDone: false,
      createdDate: new Date().getTime(),
    };
    setTodo([newItem, ...todo]);
    idRef.current += 1;
  };

  const onUpdate = (targetId) => {
    setTodo(
      todo.map((it) =>
        it.id === targetId ? { ...it, isDone: !it.isDone } : it
      )
    );
  };

  const onDelete = (targetId) => {
    setTodo(todo.filter((it) => it.id !== targetId));
  };

  return (
    <div className="App">
      <Header />
      <TodoEditor onCreate={onCreate} />
      <TodoList todo={todo} onUpdate={onUpdate} onDelete={onDelete} />
    </div>
  );
}

export default App;