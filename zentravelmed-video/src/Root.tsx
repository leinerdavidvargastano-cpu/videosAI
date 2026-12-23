import { Composition, Folder, Still } from "remotion";
import { ZenTravelMedAd, totalDuration } from "./ZenTravelMedAd";
import { Hook } from "./scenes/Hook";
import { Intro } from "./scenes/Intro";
import { Problem } from "./scenes/Problem";
import { LoopNotTheWorst, LoopSomethingDifferent } from "./scenes/OpenLoop";
import { NotATemplate } from "./scenes/NotATemplate";
import { Reveal } from "./scenes/Reveal";
import { CallToAction } from "./scenes/CallToAction";
import { CruceroVideo, cruceroTotal } from "./crucero/CruceroVideo";
import { ElevatorHook } from "./crucero/scenes/ElevatorHook";
import { SailingIntro } from "./crucero/scenes/SailingIntro";
import { WaterFromSea } from "./crucero/scenes/WaterFromSea";
import { CruiseLoopCrazier, CruiseLoopTrick } from "./crucero/scenes/CruiseLoops";
import { FloatingCity } from "./crucero/scenes/FloatingCity";
import { MysteryFour } from "./crucero/scenes/MysteryFour";
import { CruiseCTA } from "./crucero/scenes/CruiseCTA";
import { ErroresVideo, erroresTotal } from "./errores/ErroresVideo";
import { DeniedHook } from "./errores/scenes/DeniedHook";
import { ThreeMistakesIntro } from "./errores/scenes/ThreeMistakesIntro";
import { PassportMistake } from "./errores/scenes/PassportMistake";
import { LoopEveryone, LoopPocket } from "./errores/scenes/MistakesLoops";
import { LuggageMistake } from "./errores/scenes/LuggageMistake";
import { InsuranceMistake } from "./errores/scenes/InsuranceMistake";
import { MistakesCTA } from "./errores/scenes/MistakesCTA";
import { EdayVideo, edayTotal } from "./edaycopy/EdayVideo";
import { HotPaperHook } from "./edaycopy/scenes/HotPaperHook";
import { TonerIntro } from "./edaycopy/scenes/TonerIntro";
import { FirstCopyScene } from "./edaycopy/scenes/FirstCopyScene";
import { EdayLoopAfter, EdayLoopUseful } from "./edaycopy/scenes/EdayLoops";
import { RejectedScene } from "./edaycopy/scenes/RejectedScene";
import { RentOrBuy } from "./edaycopy/scenes/RentOrBuy";
import { EdayCTA } from "./edaycopy/scenes/EdayCTA";
import { AtascosVideo, atascosTotal } from "./atascos/AtascosVideo";
import { ZenCartagena, ZenCotizar, ZenCruceros, ZenPersonas } from "./marathon/videos";
import { ZenJapon } from "./marathon/japon";
import { MiniZenPrimerCrucero, ZenPrimerCrucero } from "./marathon/primerCruceroPapel";
import { EdayImpresora } from "./edaycopy/impresora";
import { EdayAdPost } from "./edaycopy/AdPost";
import { TanoGitGitHub } from "./tanosoft/gitgithub";
import { TanoLedAzul } from "./tanosoft/led/ledazul";
import { TanoFrontBack } from "./tanosoft/frontback";
import { TanoFrontBack as TanoFrontBackCorto } from "./tanosoft/frontback/frontback";
import { TanoHtmlCssJs } from "./tanosoft/html/html";
import { TanoApis } from "./tanosoft/serie/apis";
import { TanoSql } from "./tanosoft/serie/sql";
import { TanoPythonJs } from "./tanosoft/serie/pyjs";
import { TanoPrimerPrograma } from "./tanosoft/serie/primer";
import { TanoAlgoritmo } from "./tanosoft/serie/algoritmo";
import { MiniTransistor, TanoTransistor } from "./tanosoft/serie/transistor";
import { MiniCondicionales, TanoCondicionales } from "./tanosoft/serie/condicionales";
import { MiniBug, TanoBug } from "./tanosoft/serie/bug";
import { MiniProcesador, TanoProcesador } from "./tanosoft/serie/procesador";
import { MiniCuello, TanoCuello } from "./tanosoft/serie/cuello";
import { MiniSsd, TanoSsd } from "./tanosoft/serie/ssd";
import { MiniSeo, TanoSeo } from "./tanosoft/serie/seo";
import { MiniRam, TanoRam } from "./tanosoft/serie/ram";
import { MiniIntelRyzen, TanoIntelRyzen } from "./tanosoft/serie/intelryzen";
import { MiniPc2m, TanoPc2m } from "./tanosoft/serie/pc2m";
import { MiniGta6, TanoGta6 } from "./tanosoft/serie/gta6";
import { MiniWow, TanoWow } from "./tanosoft/serie/wow";
import { MiniGitDos, TanoGitDos } from "./tanosoft/serie/git";
import { MiniReact, TanoReact } from "./tanosoft/serie/react";
import { MiniFunciones, TanoFunciones } from "./tanosoft/serie/funciones";
import { MiniAsistencia, TanoAsistencia } from "./tanosoft/serie/asistencia";
import { MiniFuncionesVida, TanoFuncionesVida } from "./tanosoft/serie/funcionesVida";
import { MiniSsdPlaca, TanoSsdPlaca } from "./tanosoft/serie/ssdPlaca";
import { MiniIntel, TanoIntel } from "./tanosoft/serie/intel";
import { MiniTanix, TanoTanix } from "./tanosoft/serie/tanix";
import { MiniTanixHabla, TANIX_HABLA_TOTAL, TanixFondo, TanixHabla } from "./tanosoft/serie/tanixHabla";
import { MiniTanixPresentacion, TANIX_PRES_TOTAL, TanixPresentacion } from "./tanosoft/serie/tanixPresentacion";
import { MiniTanixPoo, TANIX_POO_TOTAL, TanixPoo } from "./tanosoft/serie/tanixPoo";
import { MiniTanixReactNext, TANIX_REACT_NEXT_TOTAL, TanixReactNext } from "./tanosoft/serie/tanixReactNext";
import { MiniTanixColor, TANIX_COLOR_TOTAL, TanixColor } from "./tanosoft/serie/tanixColor";
import { MiniPyVsJs, PY_VS_JS_TOTAL, PyVsJs } from "./tanosoft/serie/pyVsJs";
import { Comentarios, COMENTARIOS_TOTAL, MiniComentarios } from "./tanosoft/serie/comentarios";
import { Letra, LETRA_TOTAL, MiniLetra } from "./tanosoft/serie/letra";
import { AngularVideo, ANGULAR_TOTAL, MiniAngular } from "./tanosoft/serie/angular";
import { WindowsLinux, WINDOWS_LINUX_TOTAL, MiniWindowsLinux } from "./tanosoft/serie/windowsLinux";
import { NodeVideo, NODE_TOTAL, MiniNode } from "./tanosoft/serie/node";
import { ExpressVideo, EXPRESS_TOTAL, MiniExpress } from "./tanosoft/serie/express";
import { RtxVideo, RTX_TOTAL, MiniRtx } from "./tanosoft/serie/rtx";
import { EditarVideo, EDITAR_TOTAL, MiniEditar } from "./tanosoft/serie/editar";
import { EditarCortoVideo, EDITAR_CORTO_TOTAL, MiniEditarCorto } from "./tanosoft/serie/editarCorto";
import { TigoVideo, TIGO_TOTAL, MiniTigo } from "./tanosoft/serie/tigo";
import { MiniTanixBienvenida, TANIX_BIENVENIDA_TOTAL, TanixBienvenida } from "./tanosoft/serie/tanixBienvenida";
import { EdayInsumos, MiniEdayInsumos } from "./edaycopy/insumos";
import { EdayErrores, MiniEdayErrores } from "./edaycopy/errores";
import { EdayExtintor, MiniEdayExtintor } from "./edaycopy/extintor";
import { MiniZenHiroshima, ZenHiroshima } from "./marathon/hiroshima";
import { MiniZenGaleon, ZenGaleon } from "./marathon/galeon";
import { MiniZenPrimeraGuerra, ZenPrimeraGuerra } from "./marathon/primeraGuerra";
import { MiniZenMuroBerlin, ZenMuroBerlin } from "./marathon/muroBerlin";
import { MiniZenSegundaGuerra, ZenSegundaGuerra } from "./marathon/segundaGuerra";
import { MiniZenFiesteros, ZenFiesteros } from "./marathon/fiesteros";
import { MiniZenTrabajo, ZenTrabajo } from "./marathon/trabajo";
import { MiniZenGuerraFria, ZenGuerraFria } from "./marathon/guerraFria";
import { MiniZenColombiaCorea, ZenColombiaCorea } from "./marathon/colombiaCorea";
import { MiniZenEstaciones, ZenEstaciones } from "./marathon/estaciones";
import { MiniZenCanalPanama, ZenCanalPanama } from "./marathon/canalPanama";
import { EdayAnuncio, MiniEdayAnuncio } from "./edaycopy/anuncio";
import { EdayToner, MiniEdayToner } from "./edaycopy/toner";
import { EdayBogota, MiniEdayBogota } from "./edaycopy/bogota";
import { EdayMP3055, MiniEdayMP3055 } from "./edaycopy/mp3055";
import { EdayMPC3004, MiniEdayMPC3004 } from "./edaycopy/mpc3004";
import { EdayC125 } from "./edaycopy/c125";
import { EdayC4500 } from "./edaycopy/c4500";
import { EdayMA4500 } from "./edaycopy/ma4500";
import { EdayM320 } from "./edaycopy/m320";
import { EdayCohete } from "./edaycopy/cohete";
import { EdayComparar2701, MiniEdayComparar2701 } from "./edaycopy/comparar2701";
import { EdayComprarAlquilar, MiniEdayComprarAlquilar } from "./edaycopy/comprarAlquilar";
import { ZenOpiniones, MiniZenOpiniones } from "./marathon/opiniones";
import { ZenCuriosidades1, MiniZenCuriosidades1 } from "./marathon/curiosidades1";
import { ZenColombia, MiniZenColombia } from "./marathon/colombia";
import { ZenKolaRoman, MiniZenKolaRoman } from "./marathon/kolaRoman";
import { ZenAvion, MiniZenAvion } from "./marathon/avion";
import { MiniLogos, TanoLogos } from "./tanosoft/serie/logos";
import { MiniAlgoritmo, MiniApis, MiniFrontBack, MiniGit, MiniHtml, MiniLed, MiniPrimer, MiniPyJs, MiniSql } from "./tanosoft/serie/miniaturas";
import { withCover } from "./tanosoft/serie/Miniatura";

// Vertical 9:16 for Reels / TikTok / Shorts.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ZenTravelMedAd"
        component={ZenTravelMedAd}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={totalDuration}
      />
      <Folder name="Escenas">
        <Composition id="Gancho" component={Hook} width={1080} height={1920} fps={30} durationInFrames={90} />
        <Composition id="Introduccion" component={Intro} width={1080} height={1920} fps={30} durationInFrames={90} />
        <Composition id="Cuerpo1" component={Problem} width={1080} height={1920} fps={30} durationInFrames={150} />
        <Composition id="Bucle1" component={LoopNotTheWorst} width={1080} height={1920} fps={30} durationInFrames={60} />
        <Composition id="Cuerpo2" component={NotATemplate} width={1080} height={1920} fps={30} durationInFrames={150} />
        <Composition id="Bucle2" component={LoopSomethingDifferent} width={1080} height={1920} fps={30} durationInFrames={60} />
        <Composition id="Cuerpo3" component={Reveal} width={1080} height={1920} fps={30} durationInFrames={180} />
        <Composition id="CTA" component={CallToAction} width={1080} height={1920} fps={30} durationInFrames={150} />
      </Folder>

      <Composition
        id="CruceroCuriosidades"
        component={CruceroVideo}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={cruceroTotal}
      />
      <Folder name="Crucero-Escenas">
        <Composition id="Crucero-Gancho" component={ElevatorHook} width={1080} height={1920} fps={30} durationInFrames={90} />
        <Composition id="Crucero-Intro" component={SailingIntro} width={1080} height={1920} fps={30} durationInFrames={120} />
        <Composition id="Crucero-Agua" component={WaterFromSea} width={1080} height={1920} fps={30} durationInFrames={180} />
        <Composition id="Crucero-Bucle1" component={CruiseLoopCrazier} width={1080} height={1920} fps={30} durationInFrames={60} />
        <Composition id="Crucero-Ciudad" component={FloatingCity} width={1080} height={1920} fps={30} durationInFrames={240} />
        <Composition id="Crucero-Bucle2" component={CruiseLoopTrick} width={1080} height={1920} fps={30} durationInFrames={75} />
        <Composition id="Crucero-Cuatro" component={MysteryFour} width={1080} height={1920} fps={30} durationInFrames={240} />
        <Composition id="Crucero-CTA" component={CruiseCTA} width={1080} height={1920} fps={30} durationInFrames={240} />
      </Folder>

      <Composition
        id="ErroresViaje"
        component={ErroresVideo}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={erroresTotal}
      />
      <Folder name="Errores-Escenas">
        <Composition id="Errores-Gancho" component={DeniedHook} width={1080} height={1920} fps={30} durationInFrames={90} />
        <Composition id="Errores-Intro" component={ThreeMistakesIntro} width={1080} height={1920} fps={30} durationInFrames={120} />
        <Composition id="Errores-Pasaporte" component={PassportMistake} width={1080} height={1920} fps={30} durationInFrames={210} />
        <Composition id="Errores-Bucle1" component={LoopPocket} width={1080} height={1920} fps={30} durationInFrames={75} />
        <Composition id="Errores-Maleta" component={LuggageMistake} width={1080} height={1920} fps={30} durationInFrames={240} />
        <Composition id="Errores-Bucle2" component={LoopEveryone} width={1080} height={1920} fps={30} durationInFrames={75} />
        <Composition id="Errores-Seguro" component={InsuranceMistake} width={1080} height={1920} fps={30} durationInFrames={240} />
        <Composition id="Errores-CTA" component={MistakesCTA} width={1080} height={1920} fps={30} durationInFrames={240} />
      </Folder>

      {/* Client: EdayCopy Digital (copier repair and rental, Medellín) */}
      <Composition
        id="EdayCopyCuriosidades"
        component={EdayVideo}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={edayTotal}
      />
      <Folder name="EdayCopy-Escenas">
        <Composition id="Eday-Gancho" component={HotPaperHook} width={1080} height={1920} fps={30} durationInFrames={90} />
        <Composition id="Eday-Toner" component={TonerIntro} width={1080} height={1920} fps={30} durationInFrames={150} />
        <Composition id="Eday-1938" component={FirstCopyScene} width={1080} height={1920} fps={30} durationInFrames={210} />
        <Composition id="Eday-Bucle1" component={EdayLoopAfter} width={1080} height={1920} fps={30} durationInFrames={75} />
        <Composition id="Eday-Rechazado" component={RejectedScene} width={1080} height={1920} fps={30} durationInFrames={270} />
        <Composition id="Eday-Bucle2" component={EdayLoopUseful} width={1080} height={1920} fps={30} durationInFrames={75} />
        <Composition id="Eday-Alquilar" component={RentOrBuy} width={1080} height={1920} fps={30} durationInFrames={270} />
        <Composition id="Eday-CTA" component={EdayCTA} width={1080} height={1920} fps={30} durationInFrames={270} />
      </Folder>

      <Still id="EdayAdPost" component={EdayAdPost} width={1080} height={1350} />
      <Composition id="EdayCopyImpresora" component={EdayImpresora.Component} width={1080} height={1920} fps={30} durationInFrames={EdayImpresora.total} />
      {/* EdayCopy Digital: tutorial in the preferred style (guion-ejemplo-tutorial.md) */}
      <Composition
        id="EdayCopyAtascos"
        component={AtascosVideo}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={atascosTotal}
      />

      {/* Client: TanoSoft (software company) */}
      <Composition id="TanoSoft-GitGitHub" component={withCover(TanoGitGitHub.Component, MiniGit)} width={1080} height={1920} fps={30} durationInFrames={TanoGitGitHub.total} />
      <Composition id="TanoSoft-LedAzul" component={withCover(TanoLedAzul.Component, MiniLed)} width={1080} height={1920} fps={30} durationInFrames={TanoLedAzul.total} />
      <Composition id="TanoSoft-FrontendBackend" component={withCover(TanoFrontBack.Component, MiniFrontBack)} width={1080} height={1920} fps={30} durationInFrames={TanoFrontBack.total} />
      <Composition id="TanoSoft-FrontBack" component={withCover(TanoFrontBackCorto.Component, MiniFrontBack)} width={1080} height={1920} fps={30} durationInFrames={TanoFrontBackCorto.total} />
      <Composition id="TanoSoft-HtmlCssJs" component={withCover(TanoHtmlCssJs.Component, MiniHtml)} width={1080} height={1920} fps={30} durationInFrames={TanoHtmlCssJs.total} />
      <Composition id="TanoSoft-Apis" component={withCover(TanoApis.Component, MiniApis)} width={1080} height={1920} fps={30} durationInFrames={TanoApis.total} />
      <Composition id="TanoSoft-Sql" component={withCover(TanoSql.Component, MiniSql)} width={1080} height={1920} fps={30} durationInFrames={TanoSql.total} />
      <Composition id="TanoSoft-PythonJs" component={withCover(TanoPythonJs.Component, MiniPyJs)} width={1080} height={1920} fps={30} durationInFrames={TanoPythonJs.total} />
      <Composition id="TanoSoft-PrimerPrograma" component={withCover(TanoPrimerPrograma.Component, MiniPrimer)} width={1080} height={1920} fps={30} durationInFrames={TanoPrimerPrograma.total} />
      <Composition id="TanoSoft-Algoritmo" component={withCover(TanoAlgoritmo.Component, MiniAlgoritmo)} width={1080} height={1920} fps={30} durationInFrames={TanoAlgoritmo.total} />
      <Composition id="TanoSoft-Transistor" component={withCover(TanoTransistor.Component, MiniTransistor)} width={1080} height={1920} fps={30} durationInFrames={TanoTransistor.total} />
      <Composition id="TanoSoft-Condicionales" component={withCover(TanoCondicionales.Component, MiniCondicionales)} width={1080} height={1920} fps={30} durationInFrames={TanoCondicionales.total} />
      <Composition id="TanoSoft-Bug" component={withCover(TanoBug.Component, MiniBug)} width={1080} height={1920} fps={30} durationInFrames={TanoBug.total} />
      <Composition id="TanoSoft-Procesador" component={withCover(TanoProcesador.Component, MiniProcesador)} width={1080} height={1920} fps={30} durationInFrames={TanoProcesador.total} />
      <Composition id="TanoSoft-Cuello" component={withCover(TanoCuello.Component, MiniCuello)} width={1080} height={1920} fps={30} durationInFrames={TanoCuello.total} />
      <Composition id="TanoSoft-Ssd" component={withCover(TanoSsd.Component, MiniSsd)} width={1080} height={1920} fps={30} durationInFrames={TanoSsd.total} />
      <Composition id="TanoSoft-Seo" component={withCover(TanoSeo.Component, MiniSeo)} width={1080} height={1920} fps={30} durationInFrames={TanoSeo.total} />
      <Composition id="TanoSoft-Ram" component={withCover(TanoRam.Component, MiniRam)} width={1080} height={1920} fps={30} durationInFrames={TanoRam.total} />
      <Composition id="TanoSoft-IntelRyzen" component={withCover(TanoIntelRyzen.Component, MiniIntelRyzen)} width={1080} height={1920} fps={30} durationInFrames={TanoIntelRyzen.total} />
      <Composition id="TanoSoft-PC2M" component={withCover(TanoPc2m.Component, MiniPc2m)} width={1080} height={1920} fps={30} durationInFrames={TanoPc2m.total} />
      <Composition id="TanoSoft-Wow" component={withCover(TanoWow.Component, MiniWow)} width={1080} height={1920} fps={30} durationInFrames={TanoWow.total} />
      <Composition id="TanoSoft-Git" component={withCover(TanoGitDos.Component, MiniGitDos)} width={1080} height={1920} fps={30} durationInFrames={TanoGitDos.total} />
      <Composition id="TanoSoft-React" component={withCover(TanoReact.Component, MiniReact)} width={1080} height={1920} fps={30} durationInFrames={TanoReact.total} />
      <Composition id="TanoSoft-Funciones" component={withCover(TanoFunciones.Component, MiniFunciones)} width={1080} height={1920} fps={30} durationInFrames={TanoFunciones.total} />
      <Composition id="TanoSoft-Asistencia" component={withCover(TanoAsistencia.Component, MiniAsistencia)} width={1080} height={1920} fps={30} durationInFrames={TanoAsistencia.total} />
      <Composition id="TanoSoft-FuncionesVida" component={withCover(TanoFuncionesVida.Component, MiniFuncionesVida)} width={1080} height={1920} fps={30} durationInFrames={TanoFuncionesVida.total} />
      <Composition id="TanoSoft-SsdPlaca" component={withCover(TanoSsdPlaca.Component, MiniSsdPlaca)} width={1080} height={1920} fps={30} durationInFrames={TanoSsdPlaca.total} />
      <Composition id="TanoSoft-Intel" component={withCover(TanoIntel.Component, MiniIntel)} width={1080} height={1920} fps={30} durationInFrames={TanoIntel.total} />
      <Composition id="TanoSoft-Tanix" component={withCover(TanoTanix.Component, MiniTanix)} width={1080} height={1920} fps={30} durationInFrames={TanoTanix.total} />
      <Composition id="TanoSoft-TanixHabla" component={withCover(TanixHabla, MiniTanixHabla)} width={1080} height={1920} fps={30} durationInFrames={TANIX_HABLA_TOTAL} />
      <Composition id="TanoSoft-TanixPresentacion" component={withCover(TanixPresentacion, MiniTanixPresentacion)} width={1080} height={1920} fps={30} durationInFrames={TANIX_PRES_TOTAL} />
      <Composition id="TanoSoft-TanixBienvenida" component={withCover(TanixBienvenida, MiniTanixBienvenida)} width={1920} height={1080} fps={30} durationInFrames={TANIX_BIENVENIDA_TOTAL} />
      <Composition id="TanoSoft-TanixReactNext" component={withCover(TanixReactNext, MiniTanixReactNext)} width={1080} height={1920} fps={30} durationInFrames={TANIX_REACT_NEXT_TOTAL} />
      <Composition id="TanoSoft-TanixColor" component={withCover(TanixColor, MiniTanixColor)} width={1080} height={1920} fps={30} durationInFrames={TANIX_COLOR_TOTAL} />
      <Composition id="TanoSoft-PyVsJs" component={withCover(PyVsJs, MiniPyVsJs)} width={1080} height={1920} fps={30} durationInFrames={PY_VS_JS_TOTAL} />
      <Composition id="TanoSoft-Comentarios" component={withCover(Comentarios, MiniComentarios)} width={1080} height={1920} fps={30} durationInFrames={COMENTARIOS_TOTAL} />
      <Composition id="TanoSoft-Letra" component={withCover(Letra, MiniLetra)} width={1080} height={1920} fps={30} durationInFrames={LETRA_TOTAL} />
      <Composition id="TanoSoft-Angular" component={withCover(AngularVideo, MiniAngular)} width={1080} height={1920} fps={30} durationInFrames={ANGULAR_TOTAL} />
      <Composition id="TanoSoft-WindowsLinux" component={withCover(WindowsLinux, MiniWindowsLinux)} width={1080} height={1920} fps={30} durationInFrames={WINDOWS_LINUX_TOTAL} />
      <Composition id="TanoSoft-Node" component={withCover(NodeVideo, MiniNode)} width={1080} height={1920} fps={30} durationInFrames={NODE_TOTAL} />
      <Composition id="TanoSoft-Express" component={withCover(ExpressVideo, MiniExpress)} width={1080} height={1920} fps={30} durationInFrames={EXPRESS_TOTAL} />
      <Composition id="TanoSoft-RTX" component={withCover(RtxVideo, MiniRtx)} width={1080} height={1920} fps={30} durationInFrames={RTX_TOTAL} />
      <Composition id="TanoSoft-Editar" component={withCover(EditarVideo, MiniEditar)} width={1080} height={1920} fps={30} durationInFrames={EDITAR_TOTAL} />
      <Composition id="TanoSoft-Editar-Corto" component={withCover(EditarCortoVideo, MiniEditarCorto)} width={1080} height={1920} fps={30} durationInFrames={EDITAR_CORTO_TOTAL} />
      <Composition id="TanoSoft-Tigo" component={withCover(TigoVideo, MiniTigo)} width={1080} height={1920} fps={30} durationInFrames={TIGO_TOTAL} />
      <Composition id="TanoSoft-TanixPoo" component={withCover(TanixPoo, MiniTanixPoo)} width={1080} height={1920} fps={30} durationInFrames={TANIX_POO_TOTAL} />
      <Composition id="TanoSoft-GTA6" component={withCover(TanoGta6.Component, MiniGta6)} width={1080} height={1920} fps={30} durationInFrames={TanoGta6.total} />
      <Composition id="EdayCopy-Insumos" component={withCover(EdayInsumos.Component, MiniEdayInsumos)} width={1080} height={1920} fps={30} durationInFrames={EdayInsumos.total} />
      <Composition id="EdayCopy-Errores" component={withCover(EdayErrores.Component, MiniEdayErrores)} width={1080} height={1920} fps={30} durationInFrames={EdayErrores.total} />
      <Composition id="EdayCopy-Extintor" component={withCover(EdayExtintor.Component, MiniEdayExtintor)} width={1080} height={1920} fps={30} durationInFrames={EdayExtintor.total} />
      <Composition id="Zen-Hiroshima" component={withCover(ZenHiroshima.Component, MiniZenHiroshima)} width={1080} height={1920} fps={30} durationInFrames={ZenHiroshima.total} />
      <Composition id="Zen-Galeon" component={withCover(ZenGaleon.Component, MiniZenGaleon)} width={1080} height={1920} fps={30} durationInFrames={ZenGaleon.total} />
      <Composition id="Zen-PrimeraGuerra" component={withCover(ZenPrimeraGuerra.Component, MiniZenPrimeraGuerra)} width={1080} height={1920} fps={30} durationInFrames={ZenPrimeraGuerra.total} />
      <Composition id="Zen-MuroBerlin" component={withCover(ZenMuroBerlin.Component, MiniZenMuroBerlin)} width={1080} height={1920} fps={30} durationInFrames={ZenMuroBerlin.total} />
      <Composition id="Zen-SegundaGuerra" component={withCover(ZenSegundaGuerra.Component, MiniZenSegundaGuerra)} width={1080} height={1920} fps={30} durationInFrames={ZenSegundaGuerra.total} />
      <Composition id="Zen-Fiesteros" component={withCover(ZenFiesteros.Component, MiniZenFiesteros)} width={1080} height={1920} fps={30} durationInFrames={ZenFiesteros.total} />
      <Composition id="Zen-Trabajo" component={withCover(ZenTrabajo.Component, MiniZenTrabajo)} width={1080} height={1920} fps={30} durationInFrames={ZenTrabajo.total} />
      <Composition id="Zen-GuerraFria" component={withCover(ZenGuerraFria.Component, MiniZenGuerraFria)} width={1080} height={1920} fps={30} durationInFrames={ZenGuerraFria.total} />
      <Composition id="Zen-ColombiaCorea" component={withCover(ZenColombiaCorea.Component, MiniZenColombiaCorea)} width={1080} height={1920} fps={30} durationInFrames={ZenColombiaCorea.total} />
      <Composition id="Zen-Estaciones" component={withCover(ZenEstaciones.Component, MiniZenEstaciones)} width={1080} height={1920} fps={30} durationInFrames={ZenEstaciones.total} />
      <Composition id="Zen-CanalPanama" component={withCover(ZenCanalPanama.Component, MiniZenCanalPanama)} width={1080} height={1920} fps={30} durationInFrames={ZenCanalPanama.total} />
      <Composition id="EdayCopy-Anuncio" component={withCover(EdayAnuncio.Component, MiniEdayAnuncio)} width={1080} height={1920} fps={30} durationInFrames={EdayAnuncio.total} />
      <Composition id="EdayCopy-Toner" component={withCover(EdayToner.Component, MiniEdayToner)} width={1080} height={1920} fps={30} durationInFrames={EdayToner.total} />
      <Composition id="EdayCopy-Bogota" component={withCover(EdayBogota.Component, MiniEdayBogota)} width={1080} height={1920} fps={30} durationInFrames={EdayBogota.total} />
      <Composition id="EdayCopy-MP3055" component={withCover(EdayMP3055.Component, MiniEdayMP3055)} width={1080} height={1920} fps={30} durationInFrames={EdayMP3055.total} />
      <Composition id="EdayCopy-MPC3004" component={withCover(EdayMPC3004.Component, MiniEdayMPC3004)} width={1080} height={1920} fps={30} durationInFrames={EdayMPC3004.total} />
      <Composition id="EdayCopy-C125" component={EdayC125.Component} width={1080} height={1920} fps={30} durationInFrames={EdayC125.total} />
      <Composition id="EdayCopy-C4500" component={EdayC4500.Component} width={1080} height={1920} fps={30} durationInFrames={EdayC4500.total} />
      <Composition id="EdayCopy-MA4500" component={EdayMA4500.Component} width={1080} height={1920} fps={30} durationInFrames={EdayMA4500.total} />
      <Composition id="EdayCopy-M320" component={EdayM320.Component} width={1080} height={1920} fps={30} durationInFrames={EdayM320.total} />
      <Composition id="EdayCopy-Cohete" component={EdayCohete.Component} width={1080} height={1920} fps={30} durationInFrames={EdayCohete.total} />
      <Composition id="EdayCopy-M2701-vs-IM2702" component={withCover(EdayComparar2701.Component, MiniEdayComparar2701)} width={1080} height={1920} fps={30} durationInFrames={EdayComparar2701.total} />
      <Composition id="EdayCopy-Comprar-o-Alquilar" component={withCover(EdayComprarAlquilar.Component, MiniEdayComprarAlquilar)} width={1080} height={1920} fps={30} durationInFrames={EdayComprarAlquilar.total} />
      <Composition id="Zen-Opiniones-Google" component={withCover(ZenOpiniones.Component, MiniZenOpiniones)} width={1080} height={1920} fps={30} durationInFrames={ZenOpiniones.total} />
      <Composition id="Zen-Curiosidades-1" component={withCover(ZenCuriosidades1.Component, MiniZenCuriosidades1)} width={1080} height={1920} fps={30} durationInFrames={ZenCuriosidades1.total} />
      <Composition id="Zen-Colombia" component={withCover(ZenColombia.Component, MiniZenColombia)} width={1080} height={1920} fps={30} durationInFrames={ZenColombia.total} />
      <Composition id="Zen-KolaRoman" component={withCover(ZenKolaRoman.Component, MiniZenKolaRoman)} width={1080} height={1920} fps={30} durationInFrames={ZenKolaRoman.total} />
      <Composition id="Zen-Avion" component={withCover(ZenAvion.Component, MiniZenAvion)} width={1080} height={1920} fps={30} durationInFrames={ZenAvion.total} />
      <Composition id="TanoSoft-Logos" component={withCover(TanoLogos.Component, MiniLogos)} width={1080} height={1920} fps={30} durationInFrames={TanoLogos.total} />
      <Folder name="Miniaturas-TanoSoft">
        <Still id="Miniatura-GitGitHub" component={MiniGit} width={1080} height={1920} />
        <Still id="Miniatura-EdayInsumos" component={MiniEdayInsumos} width={1080} height={1920} />
        <Still id="Miniatura-EdayErrores" component={MiniEdayErrores} width={1080} height={1920} />
        <Still id="Miniatura-EdayExtintor" component={MiniEdayExtintor} width={1080} height={1920} />
        <Still id="Miniatura-ZenHiroshima" component={MiniZenHiroshima} width={1080} height={1920} />
        <Still id="Miniatura-ZenGaleon" component={MiniZenGaleon} width={1080} height={1920} />
        <Still id="Miniatura-EdayAnuncio" component={MiniEdayAnuncio} width={1080} height={1920} />
        <Still id="Miniatura-EdayToner" component={MiniEdayToner} width={1080} height={1920} />
        <Still id="Miniatura-EdayBogota" component={MiniEdayBogota} width={1080} height={1920} />
        <Still id="Miniatura-EdayMP3055" component={MiniEdayMP3055} width={1080} height={1920} />
        <Still id="Miniatura-EdayMPC3004" component={MiniEdayMPC3004} width={1080} height={1920} />
        <Still id="Miniatura-EdayComparar2701" component={MiniEdayComparar2701} width={1080} height={1920} />
        <Still id="Miniatura-EdayComprarAlquilar" component={MiniEdayComprarAlquilar} width={1080} height={1920} />
        <Still id="Miniatura-ZenOpiniones" component={MiniZenOpiniones} width={1080} height={1920} />
        <Still id="Miniatura-ZenCuriosidades1" component={MiniZenCuriosidades1} width={1080} height={1920} />
        <Still id="Miniatura-Zen-Colombia" component={MiniZenColombia} width={1080} height={1920} />
        <Still id="Miniatura-LedAzul" component={MiniLed} width={1080} height={1920} />
        <Still id="Miniatura-FrontBack" component={MiniFrontBack} width={1080} height={1920} />
        <Still id="Miniatura-HtmlCssJs" component={MiniHtml} width={1080} height={1920} />
        <Still id="Miniatura-Apis" component={MiniApis} width={1080} height={1920} />
        <Still id="Miniatura-Sql" component={MiniSql} width={1080} height={1920} />
        <Still id="Miniatura-PythonJs" component={MiniPyJs} width={1080} height={1920} />
        <Still id="Miniatura-PrimerPrograma" component={MiniPrimer} width={1080} height={1920} />
        <Still id="Miniatura-Algoritmo" component={MiniAlgoritmo} width={1080} height={1920} />
        <Still id="Miniatura-Transistor" component={MiniTransistor} width={1080} height={1920} />
        <Still id="Miniatura-Condicionales" component={MiniCondicionales} width={1080} height={1920} />
        <Still id="Miniatura-Bug" component={MiniBug} width={1080} height={1920} />
        <Still id="Miniatura-Procesador" component={MiniProcesador} width={1080} height={1920} />
        <Still id="Miniatura-Cuello" component={MiniCuello} width={1080} height={1920} />
        <Still id="Miniatura-Ssd" component={MiniSsd} width={1080} height={1920} />
        <Still id="Miniatura-Seo" component={MiniSeo} width={1080} height={1920} />
        <Still id="Miniatura-Ram" component={MiniRam} width={1080} height={1920} />
        <Still id="Miniatura-IntelRyzen" component={MiniIntelRyzen} width={1080} height={1920} />
        <Still id="Miniatura-PC2M" component={MiniPc2m} width={1080} height={1920} />
        <Still id="Miniatura-Wow" component={MiniWow} width={1080} height={1920} />
        <Still id="Miniatura-Git" component={MiniGitDos} width={1080} height={1920} />
        <Still id="Miniatura-React" component={MiniReact} width={1080} height={1920} />
        <Still id="Miniatura-Funciones" component={MiniFunciones} width={1080} height={1920} />
        <Still id="Miniatura-Asistencia" component={MiniAsistencia} width={1080} height={1920} />
        <Still id="Miniatura-FuncionesVida" component={MiniFuncionesVida} width={1080} height={1920} />
        <Still id="Miniatura-SsdPlaca" component={MiniSsdPlaca} width={1080} height={1920} />
        <Still id="Miniatura-Intel" component={MiniIntel} width={1080} height={1920} />
        <Still id="Miniatura-Tanix" component={MiniTanix} width={1080} height={1920} />
        <Still id="Miniatura-TanixHabla" component={MiniTanixHabla} width={1080} height={1920} />
        <Still id="Miniatura-TanixPresentacion" component={MiniTanixPresentacion} width={1080} height={1920} />
        <Still id="TanixFondo" component={TanixFondo} width={1080} height={1920} defaultProps={{ fondo: "calle" as const }} />
        <Still id="Miniatura-GTA6" component={MiniGta6} width={1080} height={1920} />
        <Still id="Miniatura-Logos" component={MiniLogos} width={1080} height={1920} />
      </Folder>

      {/* Zen Travel Medellín: TikTok marathon, built from the website recording */}
      <Folder name="Maraton-ZenTravel">
        <Composition id="Zen-Cotizar" component={ZenCotizar.Component} width={1080} height={1920} fps={30} durationInFrames={ZenCotizar.total} />
        <Composition id="Zen-Cruceros" component={ZenCruceros.Component} width={1080} height={1920} fps={30} durationInFrames={ZenCruceros.total} />
        <Composition id="Zen-Cartagena" component={ZenCartagena.Component} width={1080} height={1920} fps={30} durationInFrames={ZenCartagena.total} />
        <Composition id="Zen-Personas" component={ZenPersonas.Component} width={1080} height={1920} fps={30} durationInFrames={ZenPersonas.total} />
        <Composition id="Zen-Japon" component={ZenJapon.Component} width={1080} height={1920} fps={30} durationInFrames={ZenJapon.total} />
        <Composition id="Zen-PrimerCrucero" component={withCover(ZenPrimerCrucero.Component, MiniZenPrimerCrucero)} width={1080} height={1920} fps={30} durationInFrames={ZenPrimerCrucero.total} />
        <Still id="Miniatura-ZenPrimerCrucero" component={MiniZenPrimerCrucero} width={1080} height={1920} />
      </Folder>
    </>
  );
};
