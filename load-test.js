import http from 'k6/http';
import { sleep } from 'k6';

export let options = {
  stages: [
    { duration: '10s', target: 20 }, // 20 usuarios concurrentes
    { duration: '20s', target: 50 }, // sube a 50
    { duration: '10s', target: 0 },  // baja a 0
  ],
};

export default function () {
  http.get('http://localhost:3000/api/projects');
  sleep(1);
}
