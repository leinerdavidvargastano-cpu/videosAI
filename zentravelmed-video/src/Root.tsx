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
import { EdayInsumos, MiniEdayInsumos } from "./edaycopy/insumos";
import { EdayErrores, MiniEdayErrores } from "./edaycopy/errores";
import { EdayExtintor, MiniEdayExtintor } from "./edaycopy/extintor";
import { MiniZenHiroshima, ZenHiroshima } from "./marathon/hiroshima";
import { MiniZenGaleon, ZenGaleon } from "./marathon/galeon";
import { EdayAnuncio, MiniEdayAnuncio } from "./edaycopy/anuncio";
import { EdayToner, MiniEdayToner } from "./edaycopy/toner";
import { EdayBogota, MiniEdayBogota } from "./edaycopy/bogota";
import { EdayMP3055, MiniEdayMP3055 } from "./edaycopy/mp3055";
import { EdayMPC3004, MiniEdayMPC3004 } from "./edaycopy/mpc3004";
import { EdayComparar2701, MiniEdayComparar2701 } from "./edaycopy/comparar2701";
import { EdayComprarAlquilar, MiniEdayComprarAlquilar } from "./edaycopy/comprarAlquilar";
import { EdayProblemas, MiniEdayProblemas } from "./edaycopy/problemas";
import { EdayTintaToner, MiniEdayTintaToner } from "./edaycopy/tintaToner";
import { EdayRicohHp, MiniEdayRicohHp } from "./edaycopy/ricohHp";
import { EdayRazones, MiniEdayRazones } from "./edaycopy/razones";
import { CURIOSIDADES_CUES, EdayCuriosidades, MiniEdayCuriosidades } from "./edaycopy/curiosidades";
import { EdayTonerTipos, MiniEdayTonerTipos, TONER_TIPOS_CUES } from "./edaycopy/tonerTipos";
import { EdayMPC6004, MiniEdayMPC6004, MPC6004_CUES } from "./edaycopy/mpc6004";
import { EdayHistoria, HISTORIA_CUES, MiniEdayHistoria } from "./edaycopy/historia";
import { EdayMP5054, MP5054_CUES, MiniEdayMP5054 } from "./edaycopy/mp5054";
import { EdayL3350, L3350_CUES, MiniEdayL3350 } from "./edaycopy/l3350";
import { EdayErroresTodos, ERRORES_TODOS_CUES, MiniEdayErroresTodos } from "./edaycopy/erroresTodos";
import { EdayHabitos, HABITOS_CUES, MiniEdayHabitos } from "./edaycopy/habitos";
import { ZenOpiniones, MiniZenOpiniones } from "./marathon/opiniones";
import { ZenCuriosidades1, MiniZenCuriosidades1 } from "./marathon/curiosidades1";
import { ZenTop10, MiniZenTop10 } from "./marathon/top10";
import { ZenInicio, MiniZenInicio } from "./marathon/inicio";
import { ZenDestinos, MiniZenDestinos } from "./marathon/destinos";
import { ZenColombia, MiniZenColombia } from "./marathon/colombia";
import { ZenNoruega1, MiniZenNoruega1 } from "./marathon/noruega1";
import { ZenNoruega2, MiniZenNoruega2 } from "./marathon/noruega2";
import { ZenTurquia, MiniZenTurquia } from "./marathon/turquia";
import { ZenEgipto, MiniZenEgipto } from "./marathon/egipto";
import { ZenMexico, MiniZenMexico } from "./marathon/mexico";
import { ZenItalia, MiniZenItalia } from "./marathon/italia";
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
      <Composition id="EdayCopy-Insumos" component={withCover(EdayInsumos.Component, MiniEdayInsumos)} width={1080} height={1920} fps={30} durationInFrames={EdayInsumos.total} />
      <Composition id="EdayCopy-Errores" component={withCover(EdayErrores.Component, MiniEdayErrores)} width={1080} height={1920} fps={30} durationInFrames={EdayErrores.total} />
      <Composition id="EdayCopy-Extintor" component={withCover(EdayExtintor.Component, MiniEdayExtintor)} width={1080} height={1920} fps={30} durationInFrames={EdayExtintor.total} />
      <Composition id="Zen-Hiroshima" component={withCover(ZenHiroshima.Component, MiniZenHiroshima)} width={1080} height={1920} fps={30} durationInFrames={ZenHiroshima.total} />
      <Composition id="Zen-Galeon" component={withCover(ZenGaleon.Component, MiniZenGaleon)} width={1080} height={1920} fps={30} durationInFrames={ZenGaleon.total} />
      <Composition id="EdayCopy-Anuncio" component={withCover(EdayAnuncio.Component, MiniEdayAnuncio)} width={1080} height={1920} fps={30} durationInFrames={EdayAnuncio.total} />
      <Composition id="EdayCopy-Toner" component={withCover(EdayToner.Component, MiniEdayToner)} width={1080} height={1920} fps={30} durationInFrames={EdayToner.total} />
      <Composition id="EdayCopy-Bogota" component={withCover(EdayBogota.Component, MiniEdayBogota)} width={1080} height={1920} fps={30} durationInFrames={EdayBogota.total} />
      <Composition id="EdayCopy-MP3055" component={withCover(EdayMP3055.Component, MiniEdayMP3055)} width={1080} height={1920} fps={30} durationInFrames={EdayMP3055.total} />
      <Composition id="EdayCopy-MPC3004" component={withCover(EdayMPC3004.Component, MiniEdayMPC3004)} width={1080} height={1920} fps={30} durationInFrames={EdayMPC3004.total} />
      <Composition id="EdayCopy-M2701-vs-IM2702" component={withCover(EdayComparar2701.Component, MiniEdayComparar2701)} width={1080} height={1920} fps={30} durationInFrames={EdayComparar2701.total} />
      <Composition id="EdayCopy-Comprar-o-Alquilar" component={withCover(EdayComprarAlquilar.Component, MiniEdayComprarAlquilar)} width={1080} height={1920} fps={30} durationInFrames={EdayComprarAlquilar.total} />
      <Composition id="EdayCopy-Problemas" component={withCover(EdayProblemas.Component, MiniEdayProblemas)} width={1080} height={1920} fps={30} durationInFrames={EdayProblemas.total} />
      <Composition id="EdayCopy-Tinta-o-Toner" component={withCover(EdayTintaToner.Component, MiniEdayTintaToner)} width={1080} height={1920} fps={30} durationInFrames={EdayTintaToner.total} />
      <Composition id="EdayCopy-Ricoh-vs-HP" component={withCover(EdayRicohHp.Component, MiniEdayRicohHp)} width={1080} height={1920} fps={30} durationInFrames={EdayRicohHp.total} />
      <Composition id="EdayCopy-5-Razones" component={withCover(EdayRazones.Component, MiniEdayRazones)} width={1080} height={1920} fps={30} durationInFrames={EdayRazones.total} />
      <Composition id="EdayCopy-Curiosidades" component={withCover(EdayCuriosidades.Component, MiniEdayCuriosidades)} width={1080} height={1920} fps={30} durationInFrames={EdayCuriosidades.total} defaultProps={{ cues: CURIOSIDADES_CUES }} />
      <Composition id="EdayCopy-Que-Toner" component={withCover(EdayTonerTipos.Component, MiniEdayTonerTipos)} width={1080} height={1920} fps={30} durationInFrames={EdayTonerTipos.total} defaultProps={{ cues: TONER_TIPOS_CUES }} />
      <Composition id="EdayCopy-MPC6004" component={withCover(EdayMPC6004.Component, MiniEdayMPC6004)} width={1080} height={1920} fps={30} durationInFrames={EdayMPC6004.total} defaultProps={{ cues: MPC6004_CUES }} />
      <Composition id="EdayCopy-Historia" component={withCover(EdayHistoria.Component, MiniEdayHistoria)} width={1080} height={1920} fps={30} durationInFrames={EdayHistoria.total} defaultProps={{ cues: HISTORIA_CUES }} />
      <Composition id="EdayCopy-MP5054" component={withCover(EdayMP5054.Component, MiniEdayMP5054)} width={1080} height={1920} fps={30} durationInFrames={EdayMP5054.total} defaultProps={{ cues: MP5054_CUES }} />
      <Composition id="EdayCopy-L3350" component={withCover(EdayL3350.Component, MiniEdayL3350)} width={1080} height={1920} fps={30} durationInFrames={EdayL3350.total} defaultProps={{ cues: L3350_CUES }} />
      <Composition id="EdayCopy-5-Errores-Todos" component={withCover(EdayErroresTodos.Component, MiniEdayErroresTodos)} width={1080} height={1920} fps={30} durationInFrames={EdayErroresTodos.total} defaultProps={{ cues: ERRORES_TODOS_CUES }} />
      <Composition id="EdayCopy-5-Malos-Habitos" component={withCover(EdayHabitos.Component, MiniEdayHabitos)} width={1080} height={1920} fps={30} durationInFrames={EdayHabitos.total} defaultProps={{ cues: HABITOS_CUES }} />
      <Composition id="Zen-Opiniones-Google" component={withCover(ZenOpiniones.Component, MiniZenOpiniones)} width={1080} height={1920} fps={30} durationInFrames={ZenOpiniones.total} />
      <Composition id="Zen-Curiosidades-1" component={withCover(ZenCuriosidades1.Component, MiniZenCuriosidades1)} width={1080} height={1920} fps={30} durationInFrames={ZenCuriosidades1.total} />
      <Composition id="Zen-Top10" component={withCover(ZenTop10.Component, MiniZenTop10)} width={1080} height={1920} fps={30} durationInFrames={ZenTop10.total} />
      <Composition id="Zen-Inicio" component={withCover(ZenInicio.Component, MiniZenInicio)} width={1080} height={1920} fps={30} durationInFrames={ZenInicio.total} />
      <Composition id="Zen-Destinos" component={withCover(ZenDestinos.Component, MiniZenDestinos)} width={1080} height={1920} fps={30} durationInFrames={ZenDestinos.total} />
      <Composition id="Zen-Colombia" component={withCover(ZenColombia.Component, MiniZenColombia)} width={1080} height={1920} fps={30} durationInFrames={ZenColombia.total} />
      <Composition id="Zen-Noruega-1" component={withCover(ZenNoruega1.Component, MiniZenNoruega1)} width={1080} height={1920} fps={30} durationInFrames={ZenNoruega1.total} />
      <Composition id="Zen-Noruega-2" component={withCover(ZenNoruega2.Component, MiniZenNoruega2)} width={1080} height={1920} fps={30} durationInFrames={ZenNoruega2.total} />
      <Composition id="Zen-Turquia" component={withCover(ZenTurquia.Component, MiniZenTurquia)} width={1080} height={1920} fps={30} durationInFrames={ZenTurquia.total} />
      <Composition id="Zen-Egipto" component={withCover(ZenEgipto.Component, MiniZenEgipto)} width={1080} height={1920} fps={30} durationInFrames={ZenEgipto.total} />
      <Composition id="Zen-Mexico" component={withCover(ZenMexico.Component, MiniZenMexico)} width={1080} height={1920} fps={30} durationInFrames={ZenMexico.total} />
      <Composition id="Zen-Italia" component={withCover(ZenItalia.Component, MiniZenItalia)} width={1080} height={1920} fps={30} durationInFrames={ZenItalia.total} />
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
        <Still id="Miniatura-EdayProblemas" component={MiniEdayProblemas} width={1080} height={1920} />
        <Still id="Miniatura-EdayTintaToner" component={MiniEdayTintaToner} width={1080} height={1920} />
        <Still id="Miniatura-EdayRicohHP" component={MiniEdayRicohHp} width={1080} height={1920} />
        <Still id="Miniatura-EdayRazones" component={MiniEdayRazones} width={1080} height={1920} />
        <Still id="Miniatura-EdayCuriosidades" component={MiniEdayCuriosidades} width={1080} height={1920} />
        <Still id="Miniatura-EdayQueToner" component={MiniEdayTonerTipos} width={1080} height={1920} />
        <Still id="Miniatura-EdayMPC6004" component={MiniEdayMPC6004} width={1080} height={1920} />
        <Still id="Miniatura-EdayHistoria" component={MiniEdayHistoria} width={1080} height={1920} />
        <Still id="Miniatura-EdayMP5054" component={MiniEdayMP5054} width={1080} height={1920} />
        <Still id="Miniatura-EdayL3350" component={MiniEdayL3350} width={1080} height={1920} />
        <Still id="Miniatura-EdayErroresTodos" component={MiniEdayErroresTodos} width={1080} height={1920} />
        <Still id="Miniatura-EdayHabitos" component={MiniEdayHabitos} width={1080} height={1920} />
        <Still id="Miniatura-ZenOpiniones" component={MiniZenOpiniones} width={1080} height={1920} />
        <Still id="Miniatura-ZenCuriosidades1" component={MiniZenCuriosidades1} width={1080} height={1920} />
        <Still id="Miniatura-ZenTop10" component={MiniZenTop10} width={1080} height={1920} />
        <Still id="Miniatura-ZenInicio" component={MiniZenInicio} width={1080} height={1920} />
        <Still id="Miniatura-ZenDestinos" component={MiniZenDestinos} width={1080} height={1920} />
        <Still id="Miniatura-ZenColombia" component={MiniZenColombia} width={1080} height={1920} />
        <Still id="Miniatura-ZenNoruega1" component={MiniZenNoruega1} width={1080} height={1920} />
        <Still id="Miniatura-ZenNoruega2" component={MiniZenNoruega2} width={1080} height={1920} />
        <Still id="Miniatura-ZenTurquia" component={MiniZenTurquia} width={1080} height={1920} />
        <Still id="Miniatura-ZenEgipto" component={MiniZenEgipto} width={1080} height={1920} />
        <Still id="Miniatura-ZenMexico" component={MiniZenMexico} width={1080} height={1920} />
        <Still id="Miniatura-ZenItalia" component={MiniZenItalia} width={1080} height={1920} />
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
