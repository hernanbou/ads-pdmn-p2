# OndePassa

## Integrantes
- Hernan Bou - RA 2040482523032

## Como executar

Você vai precisar do Node.js com npm no computador e do Expo Go no celular. Conecte o computador e o celular à mesma rede

### Backend

**1. Instale as dependências.** Abra um primeiro terminal na pasta `onde-passa/backend`. Execute o comando.

```powershell
npm install
```

**2. Configure o acesso ao TMDB.** Em `onde-passa/backend`, crie o arquivo de configuração local copiando o modelo.

```powershell
Copy-Item .env.example .env
```

Entre na sua conta do TMDB, abra **Configurações → API** e copie o **API Read Access Token**. No editor, abra `backend/.env`. Você encontrará esta linha:

```dotenv
TMDB_TOKEN=
```

Cole o token logo depois de `=` e salve o arquivo.

**3. Inicie o servidor.** Ainda em `onde-passa/backend`, execute:

```powershell
npm run dev
```

No navegador do computador, abra `http://localhost:3000`. A rota  deve mostrar:

```json
{ "app": "OndePassa", "status": "online" }
```

Esse JSON confirma que o backend está respondendo na porta `3000`. Deixe o terminal aberto e rodando.

### Aplicativo

**1. Instale as dependências do aplicativo.** Abra um segundo terminal na raiz `onde-passa` e execute:

```powershell
cd mobile
npm install
```

**2. Descubra o IP do computador.** Depois da instalação, no segundo terminal, em `onde-passa/mobile`, execute:

```powershell
ipconfig
```

Procure o adaptador **Wi-Fi** conectado à mesma rede do celular e anote o **Endereço IPv4** desse adaptador. No celular, `localhost` aponta para o próprio telefone. Para alcançar o backend, o aplicativo precisa do IP do computador.

**3. Ajuste a conexão com o backend.** No editor, abra `mobile/src/utils/backendClient.js`, localize `baseURL` e ajuste o endereço seguindo este modelo:

```javascript
baseURL: "http://<IP_DO_COMPUTADOR>:3000"
```

Substitua `<IP_DO_COMPUTADOR>` pelo IPv4 que você anotou, incluindo a remoção dos sinais `<` e `>`. Mantenha `http://` e a porta `3000`. Salve o arquivo.

**4. Inicie o Expo.** Se for usar um iPhone, entre na mesma conta Expo no Expo Go e no computador. Para entrar pelo computador, execute em `onde-passa/mobile`:

```powershell
npx expo login
```

Para iniciar o aplicativo, execute no segundo terminal, em `onde-passa/mobile`:

```powershell
npx expo start
```

O Expo exibirá um QR Code. Em modo LAN, a linha com `exp://` também mostra o IP do computador. Por exemplo, em `exp://192.168.1.20:8081`, o IP é `192.168.1.20`. Nesse exemplo, `8081` é a porta do servidor de desenvolvimento do Expo, que entrega o aplicativo ao celular. As consultas de filmes usam o backend em `http://192.168.1.20:3000`.

**5. Abra e confira o aplicativo.** No Android, abra o **Expo Go** e use a opção de escanear o QR Code. No iPhone, aponte a **Câmera** para o código e toque no aviso para abrir o Expo Go. Mantenha os dois terminais abertos.