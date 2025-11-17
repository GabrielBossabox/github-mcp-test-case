# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation "Menu principal" [ref=e4]:
    - generic [ref=e5]:
      - link "Home" [ref=e6] [cursor=pointer]:
        - /url: /
        - generic [ref=e7]: 🏠
        - generic [ref=e8]: Home
      - link "Histórico" [ref=e9] [cursor=pointer]:
        - /url: /historico
        - generic [ref=e10]: 📋
        - generic [ref=e11]: Histórico
  - generic [ref=e12]:
    - banner [ref=e13]:
      - generic [ref=e15]: 🔗 Encurtador de URL
    - main [ref=e16]:
      - generic [ref=e18]:
        - heading "Encurtador de URL" [level=1] [ref=e19]
        - paragraph [ref=e20]: Transforme links longos em URLs curtas e compartilháveis
        - generic [ref=e21]:
          - generic [ref=e22]:
            - generic [ref=e23]: Cole sua URL aqui
            - textbox "Cole sua URL aqui" [ref=e24]:
              - /placeholder: https://exemplo.com/sua-url-muito-longa
              - text: https://www.example.com/very-long-url-that-needs-shortening
          - button "Encurtar" [ref=e25] [cursor=pointer]
        - generic [ref=e26]:
          - generic [ref=e27]: ✓ Link curto criado com sucesso!
          - generic [ref=e28]:
            - generic [ref=e29]:
              - generic [ref=e30]: "URL original:"
              - generic [ref=e31]: https://www.example.com/very-long-url-that-needs-shortening
            - generic [ref=e32]:
              - generic [ref=e33]: "Link curto:"
              - link "http://localhost:5173/Y9fMx89" [ref=e34] [cursor=pointer]:
                - /url: http://localhost:5173/Y9fMx89
            - button "📋 Copiar link" [active] [ref=e35] [cursor=pointer]
```