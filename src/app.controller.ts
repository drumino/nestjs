import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';

@Controller('/ijalenna')
export class AppController {
    @Get()
    getHome(@Res() res: Response) {
        res.type('html').send(`
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>MINE</title>
          <style>
            body {
              background: linear-gradient(135deg, pink, deeppink);
              color: white;
              font-family: 'Segoe UI', sans-serif;
              display: flex;
              flex-direction: column;
              justify-content: center;
              align-items: center;
              height: 80vh;
              margin: 0;
              overflow: hidden;
            }
            h1 {
              font-size: 5rem;
              text-shadow: 2px 2px 5px rgba(0,0,0,0.3);
            }
            p {
              font-size: 2rem;
              color: #FFE4F3;
            }
            button {
              margin-top: 20px;
              padding: 10px 20px;
              border: none;
              background: #FFB6C1;
              color: #2C003E;
              font-size: 1.5rem;
              border-radius: 10px;
              cursor: pointer;
              transition: all 0.3s ease;
            }
            button:hover {
              background: #FFD700;
              transform: scale(1.1);
            }
          </style>
        </head>
        <body>
          <h1>Welcome BOSS</h1>
          <p>Press to impress</p>
          <button id="uwuButton">UwU</button>

          <script>
            const btn = document.getElementById('uwuButton');

            btn.addEventListener('click', () => {
              for (let i = 0; i < 10; i++) {
                const emoji = document.createElement('span');
                emoji.textContent = '🥰';
                emoji.style.position = 'absolute';
                emoji.style.left = Math.random() * window.innerWidth + 'px';
                emoji.style.top = Math.random() * window.innerHeight + 'px';
                emoji.style.fontSize = Math.random() * 40 + 20 + 'px';
                emoji.style.transition = 'all 2.5s ease-out';
                emoji.style.opacity = '1';
                document.body.appendChild(emoji);

                setTimeout(() => {
                  emoji.style.transform = 'translateY(-80px)';
                  emoji.style.opacity = '0';
                }, 100);

                setTimeout(() => emoji.remove(), 1600);
              }
            });
          </script>
        </body>
      </html>
    `);
    }
}
