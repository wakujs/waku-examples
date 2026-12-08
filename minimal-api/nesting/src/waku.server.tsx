import adapter from 'waku/adapters/default';
import { Slot_UNSTABLE as Slot } from 'waku/minimal/client';
import App from './components/App';
import AppWithoutSsr from './components/AppWithoutSsr';
import InnerApp from './components/InnerApp';

export default adapter({
  handleRequest: async (
    input,
    { renderRsc, renderHtml, renderHtmlFallback },
  ) => {
    if (input.type === 'rsc') {
      const params = new URLSearchParams(
        input.rscPath || 'App=Waku&InnerApp=0',
      );
      const result: Record<string, unknown> = {};
      if (params.has('App')) {
        result.App = <App name={params.get('App')!} />;
      }
      if (params.has('InnerApp')) {
        result.InnerApp = <InnerApp count={Number(params.get('InnerApp'))} />;
      }
      if (params.has('AppWithoutSsr')) {
        result.AppWithoutSsr = <AppWithoutSsr />;
      }
      return renderRsc(result);
    }
    if (input.type === 'http' && input.pathname === '/') {
      return renderHtml(
        await renderRsc({
          App: <App name="Waku" />,
          InnerApp: <InnerApp count={0} />,
        }),
        <Slot id="App" />,
        { rscPath: '' },
      );
    }
    if (input.type === 'http' && input.pathname === '/no-ssr') {
      return renderHtmlFallback();
    }
  },
  handleBuild: async ({
    renderRsc,
    rscPathToFileName,
    generateFile,
    generateDefaultHtml,
  }) => {
    const body = await renderRsc({
      App: <App name="Waku" />,
      InnerApp: <InnerApp count={0} />,
    });
    await generateFile(rscPathToFileName(''), body);
    for (const count of [1, 2, 3, 4, 5]) {
      const innerBody = await renderRsc({
        InnerApp: <InnerApp count={count} />,
      });
      await generateFile(rscPathToFileName(`InnerApp=${count}`), innerBody);
    }
    await generateDefaultHtml('index.html');
    await generateDefaultHtml('no-ssr/index.html');
  },
});
