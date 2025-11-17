# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation "Menu principal" [ref=e5]:
    - generic [ref=e6]:
      - link "Home" [ref=e7] [cursor=pointer]:
        - /url: /
        - generic [ref=e8]: 🏠
        - generic [ref=e9]: Home
      - link "Histórico" [ref=e10] [cursor=pointer]:
        - /url: /historico
        - generic [ref=e11]: 📋
        - generic [ref=e12]: Histórico
  - generic [ref=e13]:
    - banner [ref=e14]:
      - generic [ref=e15]:
        - button "Abrir menu" [expanded] [ref=e16] [cursor=pointer]
        - generic [ref=e21]: 🔗 Encurtador de URL
    - main [ref=e22]:
      - generic [ref=e24]:
        - heading "Encurtador de URL" [level=1] [ref=e25]
        - paragraph [ref=e26]: Transforme links longos em URLs curtas e compartilháveis
        - generic [ref=e27]:
          - generic [ref=e28]:
            - generic [ref=e29]: Cole sua URL aqui
            - textbox "Cole sua URL aqui" [active] [ref=e30]:
              - /placeholder: https://exemplo.com/sua-url-muito-longa
          - button "Encurtar" [disabled] [ref=e31]
```