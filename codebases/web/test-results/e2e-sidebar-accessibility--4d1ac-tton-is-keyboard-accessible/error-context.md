# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation "Menu principal" [ref=e4]:
    - generic [ref=e5]:
      - link "Home" [active] [ref=e6] [cursor=pointer]:
        - /url: /
        - generic [ref=e7]: 🏠
        - generic [ref=e8]: Home
      - link "Histórico" [ref=e9] [cursor=pointer]:
        - /url: /historico
        - generic [ref=e10]: 📋
        - generic [ref=e11]: Histórico
  - generic [ref=e12]:
    - banner [ref=e13]:
      - generic [ref=e14]:
        - button "Abrir menu" [ref=e15] [cursor=pointer]
        - generic [ref=e20]: 🔗 Encurtador de URL
    - main [ref=e21]:
      - generic [ref=e23]:
        - heading "Encurtador de URL" [level=1] [ref=e24]
        - paragraph [ref=e25]: Transforme links longos em URLs curtas e compartilháveis
        - generic [ref=e26]:
          - generic [ref=e27]:
            - generic [ref=e28]: Cole sua URL aqui
            - textbox "Cole sua URL aqui" [ref=e29]:
              - /placeholder: https://exemplo.com/sua-url-muito-longa
          - button "Encurtar" [disabled] [ref=e30]
```