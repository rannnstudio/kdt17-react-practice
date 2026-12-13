import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  // 상태 및 이벤트 함수 작성
  const [light, setLight] = useState("red");

  function changeLight() {
    if (light === "red") {
      setLight("yellow");
    } else if (light === "yellow") {
      setLight("green");
    } else {
      setLight("red");
    }
  }

  function prevLight() {
    if (light === "red") {
      setLight("green");
    } else if (light === "green") {
      setLight("yellow");
    } else {
      setLight("red");
    }
  }

  function resetLight() {
    setLight("red");
  }

  const message =
    light === "red"
      ? "멈추세요!"
      : light === "yellow"
        ? "주의하세요!"
        : "출발하세요!";

  return (
    <main className={`traffic-app ${light}-bg`}>
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className="traffic-light">
          <div className={`light red ${light === "red" ? "active" : ""}`}></div>
          <div
            className={`light yellow ${light === "yellow" ? "active" : ""}`}
          ></div>
          <div
            className={`light green ${light === "green" ? "active" : ""}`}
          ></div>
        </div>
      </div>

      <p className={`message ${light}-text`}>{message}</p>

      <div className="actions">
        <button type="button" onClick={prevLight}>
          이전 신호
        </button>
        <button type="button" onClick={changeLight}>
          신호 변경하기
        </button>
        <button type="button" onClick={resetLight}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
