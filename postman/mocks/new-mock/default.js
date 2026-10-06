
const http = require("http");

const PORT = process.env.PORT || 4500;

const JSON_HEADER = {
  "Content-Type": "application/json"
};

function send(res, status, data) {
  res.writeHead(status, JSON_HEADER);
  res.end(JSON.stringify(data, null, 2));
}

const directions = [
  { id: "d1", name: "Прикладная информатика" },
  { id: "d2", name: "Программная инженерия" },
  { id: "d3", name: "Информационные системы и технологии" }
];

const ratings = {
  courseContent: 5,
  teaching: 4,
  practice: 4,
  materials: 5,
  teacherFeedback: 3
};

const examples = {
  "directions-list": {
    status: 200,
    body: { directions }
  },

  "direction-d1": {
    status: 200,
    body: directions[0]
  },

  "feedback-anonymous": {
    status: 201,
    body: {
      id: "fb-0001",
      message: "Ответ сохранён",
      npsCategory: "нейтрал",
      notification: {
        id: "mail-0001",
        status: "simulated"
      }
    }
  },

  "feedback-named": {
    status: 201,
    body: {
      id: "fb-0002",
      message: "Ответ сохранён",
      npsCategory: "промоутер",
      notification: {
        id: "mail-0002",
        status: "simulated"
      }
    }
  },

  "feedback-critic": {
    status: 201,
    body: {
      id: "fb-0003",
      message: "Ответ сохранён",
      npsCategory: "критик",
      notification: {
        id: "mail-0003",
        status: "simulated"
      }
    }
  },

  "feedback-get": {
    status: 200,
    body: {
      id: "fb-0001",
      directionId: "d1",
      course: 3,
      isMaster: false,
      studyMode: "очная",
      fio: null,
      nps: 8,
      npsCategory: "нейтрал",
      ratings,
      improvements: "Добавить больше практических заданий"
    }
  },

  "notification-get": {
    status: 200,
    body: {
      feedbackId: "fb-0001",
      notification: {
        id: "mail-0001",
        status: "simulated",
        message: "Пример уведомления, реальное письмо не отправляется"
      }
    }
  },

  "error-consent": {
    status: 422,
    body: {
      error: "VALIDATION_ERROR",
      details: [{
        field: "consent",
        message: "Некорректное значение"
      }]
    }
  },

  "error-nps": {
    status: 422,
    body: {
      error: "VALIDATION_ERROR",
      details: [{
        field: "nps",
        message: "Некорректное значение"
      }]
    }
  },

  "error-rating": {
    status: 422,
    body: {
      error: "VALIDATION_ERROR",
      details: [{
        field: "ratings.materials",
        message: "Некорректное значение"
      }]
    }
  },

  "error-direction": {
    status: 422,
    body: {
      error: "VALIDATION_ERROR",
      details: [{
        field: "directionId",
        message: "Некорректное значение"
      }]
    }
  },

  "error-course": {
    status: 422,
    body: {
      error: "VALIDATION_ERROR",
      details: [{
        field: "course",
        message: "Курс обучения должен быть от 1 до 6"
      }]
    }
  }
};

const routes = {
  "directions-list": ["GET", "/api/programs"],
  "direction-d1": ["GET", "/api/programs/d1"],

  "feedback-anonymous": ["POST", "/api/feedback"],
  "feedback-named": ["POST", "/api/feedback"],
  "feedback-critic": ["POST", "/api/feedback"],

  "feedback-get": ["GET", "/api/feedback/fb-0001"],
  "notification-get": ["GET", "/api/feedback/fb-0001/notification"],

  "error-consent": ["POST", "/api/feedback"],
  "error-nps": ["POST", "/api/feedback"],
  "error-rating": ["POST", "/api/feedback"],
  "error-direction": ["POST", "/api/feedback"],
  "error-course": ["POST", "/api/feedback"]
};

const server = http.createServer((req, res) => {
  const method = req.method;
  const path = new URL(req.url, "http://localhost").pathname;
  const name = req.headers["x-mock-response-name"];

  // @endpoint GET /api/programs
  // @endpoint GET /api/programs/d1
  // @endpoint POST /api/feedback
  // @endpoint GET /api/feedback/fb-0001
  // @endpoint GET /api/feedback/fb-0001/notification

  const example = examples[name];
  const route = routes[name];

  if (example && route) {
    const [expectedMethod, expectedPath] = route;

    if (method === expectedMethod && path === expectedPath) {
      return send(res, example.status, example.body);
    }
  }

  return send(res, 404, {
    error: "Endpoint not defined",
    message: "Маршрут или Example не найден",
    path,
    method,
    example: name || null
  });
});

server.listen(PORT, () => {
  console.log(`Feedback Mock Server: http://localhost:${PORT}`);
});
