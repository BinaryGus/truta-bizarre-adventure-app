# Truta Bizarre Adventure: pacote para Android e Windows

Este pacote contém o app (`app/index.html`) e tudo o que é preciso para gerar:

- **Android**: um arquivo `.apk` para instalar direto no celular;
- **Windows 64 bits**: um instalador e uma versão portátil (`.exe`).

Os instaláveis são gerados automaticamente na nuvem do GitHub (grátis), sem instalar nada no seu computador.

## Opção 1: gerar pela nuvem (recomendado)

1. Crie uma conta gratuita em https://github.com e um repositório novo (pode ser privado).
2. Envie **todo o conteúdo desta pasta** para o repositório (botão "Add file" > "Upload files"). Inclua a pasta oculta `.github`.
3. Abra a aba **Actions**. Se o build não começar sozinho, clique em "Gerar instaláveis" > **Run workflow**.
4. Espere uns 5 a 10 minutos. Quando terminar, clique na execução e baixe, em **Artifacts**:
   - `Truta-Android-APK` (arquivo `app-debug.apk`);
   - `Truta-Windows-x64` (`Truta-Instalador-1.0.0.exe` e `Truta-Portatil-1.0.0.exe`).

### Instalar no Android
Passe o `.apk` para o celular e abra. O Android vai pedir para permitir "instalar apps desconhecidos" para o app que você usou para abrir o arquivo. É normal: o APK não vem da Play Store.

### Instalar no Windows
- **Instalador**: roda e instala como qualquer programa.
- **Portátil**: abre direto, sem instalar (pode ficar num pen drive).
- O Windows pode mostrar "O Windows protegeu o computador" porque o programa não é assinado. Clique em **Mais informações** > **Executar assim mesmo**.

## Opção 2: gerar no seu computador

**Windows (precisa de Node.js 20 ou superior):**
```
cd desktop
npm install
mkdir www
copy ..\app\index.html www\index.html
npm run dist
```
Os arquivos saem em `desktop\dist`.

**Android (precisa de Node.js, JDK 21 e Android Studio):**
```
cd mobile
npm install
mkdir www
copy ..\app\index.html www\index.html
npx cap add android
npx cap sync android
npx cap open android
```
No Android Studio: **Build > Build APK(s)**.

## Atualizar o app
Troque o arquivo `app/index.html` pela versão nova e envie de novo ao repositório. O build roda de novo sozinho.

## Seus dados
- Fichas, Stands, favoritos e o "Meu catálogo" ficam **dentro de cada instalação** (celular, Windows ou navegador). As versões **não compartilham** dados entre si.
- Para passar uma ficha de um aparelho para outro, use **Exportar** na ficha ou no Stand e **Importar** no outro aparelho.
- Limpar os dados do app ou desinstalar apaga tudo. Faça backup exportando as fichas.

## Detalhes
- As fontes do visual (Anton e Source Serif) vêm da internet. Sem conexão, o app usa fontes do sistema e continua funcionando normalmente.
- O nome do app e o identificador (`app.truta.bizarre`) ficam em `mobile/capacitor.config.json` e `desktop/package.json`. Para publicar na Play Store, o identificador precisa ser único e **não pode mudar depois**.
- Esse APK é de teste (assinatura de depuração), próprio para instalar entre amigos. A Play Store exige um pacote `.aab` assinado e uma conta de desenvolvedor.

## Se o build falhar
- Erro de versão do Java no Android: troque `java-version: 21` por `17` em `.github/workflows/build.yml` e tente de novo.
- Qualquer outro erro: abra a execução em **Actions**, copie as últimas linhas do passo que ficou vermelho e envie para quem mantém o app.
