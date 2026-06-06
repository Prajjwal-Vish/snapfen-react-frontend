import { Link } from 'react-router-dom'
import 'cropperjs/dist/cropper.min.css'
import NavBar from '../components/NavBar'
import HistoryDrawer from '../components/HistoryDrawer'
import UploadSection from '../components/UploadSection'
import ImageCropperControls from '../components/ImageCropperControls'
import BoardConfig from '../components/BoardConfig'
import ResultEmpty from '../components/ResultEmpty'
import ResultDisplay from '../components/ResultDisplay'
import HowToUse from '../components/HowToUse'
import Footer from '../components/Footer'
import FeedbackModal from '../components/FeedbackModal'
import BugReportModal from '../components/BugReportModal'
import ErrorToast from '../components/ErrorToast'
import { useAuth } from '../hooks/useAuth'
import { useFileUpload } from '../hooks/useFileUpload'
import { useImageCropping } from '../hooks/useImageCropping'
import { useAnalysis } from '../hooks/useAnalysis'
import { useErrorToast } from '../hooks/useErrorToast'
import { useHistory } from '../hooks/useHistory'
import { useFeedback } from '../hooks/useFeedback'
import { useBugReport } from '../hooks/useBugReport'

export default function Home() {
  // Auth
  const { loggedIn, username, handleLogout } = useAuth()

  // File upload
  const {
    fileInputRef,
    currentBlobRef,
    showPreview,
    previewUrl,
    setPreviewUrl,
    handleFileSelect,
    handleDrop,
  } = useFileUpload()

  // Image cropping
  const {
    cropMode,
    setCropMode,
    previewImgRef,
    isManualCropRef,
    startCropping,
    cancelCropping,
    applyCrop,
  } = useImageCropping()

  // Analysis
  const {
    rawFenBase,
    analyzedImage,
    hasResult,
    setHasResult,
    povChecked,
    setPovChecked,
    turnChecked,
    setTurnChecked,
    computedFen,
    copySuccess,
    copyFen,
    sendToBackend,
  } = useAnalysis()

  // Error handling
  const { errorMsg, showError, clearError } = useErrorToast()

  // History
  const { historyOpen, setHistoryOpen, historyItems, historyLoading, openHistory } = useHistory()

  // Feedback
  const {
    feedbackOpen,
    setFeedbackOpen,
    selectedFeedbackTag,
    setSelectedFeedbackTag,
    feedbackText,
    setFeedbackText,
    feedbackLoading,
    feedbackSent,
    submitFeedback,
  } = useFeedback()

  // Bug report
  const {
    bugOpen,
    setBugOpen,
    bugText,
    setBugText,
    bugLoading,
    bugSent,
    bugFileRef,
    submitBug,
  } = useBugReport()

  // Handlers
  const handleScan = async () => {
    if (!currentBlobRef.current) return
    await sendToBackend(
      currentBlobRef.current,
      isManualCropRef.current,
      showError
    )
  }

  const handleApplyCrop = () => {
    applyCrop((blob) => {
      currentBlobRef.current = blob
      isManualCropRef.current = true
      setPreviewUrl(URL.createObjectURL(blob))
    })
  }

  const handleLoadHistory = (item) => {
    // Note: This would need to update the analysis state
    // For now, just update what we can
    setHasResult(false)
    setHistoryOpen(false)
  }

  const handleUploadClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => fileInputRef.current?.click(), 500)
  }

  const handleSubmitFeedback = () => {
    submitFeedback(computedFen, currentBlobRef.current)
  }

  const handleNewImage = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="flex flex-col text-base text-gray-200 relative bg-slate-900 min-h-screen pt-14 md:pt-20">

      {/* Single hidden file input used everywhere */}
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />

      {/* ── NAV ── */}
      <nav className="fixed top-0 w-full z-50 glass-nav px-4 md:px-8 flex items-center justify-between h-14 md:h-20">
        <div className="flex items-center gap-2 z-20 md:absolute md:left-1/2 md:-translate-x-1/2">
          <h1 className="text-2xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 leading-tight whitespace-nowrap">
            <i className="fa-solid fa-chess-knight mr-1.5 md:mr-2" />SnapFen
          </h1>
        </div>
        <div className="flex items-center gap-1.5 md:gap-4 ml-auto z-20">
          <button onClick={openHistory} className="flex items-center gap-1.5 md:gap-2 text-gray-300 hover:text-white transition px-2 py-1.5 rounded-lg hover:bg-white/10">
            <i className="fa-solid fa-clock-rotate-left text-base md:text-lg" />
            <span className="hidden md:inline font-bold text-sm">History</span>
          </button>
          <div className="h-5 w-px bg-white/20 mx-0.5 md:mx-1" />
          {loggedIn ? (
            <>
              <span className="hidden sm:inline text-xs md:text-sm text-gray-400 font-mono max-w-[80px] md:max-w-xs truncate">{username}</span>
              <button onClick={handleLogout} className="bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 md:px-4 md:py-1.5 rounded-lg text-xs md:text-sm font-bold hover:bg-red-500/20 transition whitespace-nowrap">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-300 hover:text-white font-bold text-sm transition">Log In</Link>
              <Link to="/signup" className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 md:px-4 md:py-2 rounded-lg font-bold shadow-lg shadow-blue-500/20 transition text-xs md:text-sm">Sign Up</Link>
            </>
          )}
        </div>
      </nav>

      {/* ── HISTORY DRAWER ── */}
      <div className={`fixed top-0 right-0 h-full w-[85vw] sm:w-80 bg-[#0d1117] border-l border-white/10 z-[60] shadow-2xl flex flex-col pt-14 md:pt-20 px-4 pb-4 backdrop-blur-xl transition-transform duration-300 ${historyOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
          <h3 className="text-lg font-bold text-white"><i className="fa-solid fa-clock-rotate-left mr-2 text-purple-400" />Recent Scans</h3>
          <button onClick={() => setHistoryOpen(false)} className="text-gray-400 hover:text-white transition"><i className="fa-solid fa-xmark text-xl" /></button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {historyLoading && (
            <div className="flex flex-col items-center justify-center h-32 text-gray-500 gap-2">
              <div className="loader w-6 h-6 border-2" /><span className="text-xs">Loading...</span>
            </div>
          )}
          {!historyLoading && !loggedIn && (
            <div className="flex flex-col items-center justify-center h-32 text-gray-500 gap-2">
              <p className="text-sm">Please log in to see your history.</p>
              <Link to="/login" className="text-blue-400 text-xs hover:underline">Go to Login</Link>
            </div>
          )}
          {!historyLoading && loggedIn && historyItems?.length === 0 && (
            <p className="text-gray-500 text-center mt-10 text-sm">No scans yet.</p>
          )}
          {!historyLoading && historyItems?.map((item, i) => (
            <div key={i} onClick={() => loadHistoryItem(item)} className="p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 cursor-pointer transition flex gap-3 items-center">
              <img src={item.image} className="w-12 h-12 rounded-lg object-cover border border-white/20" alt="" />
              <div className="overflow-hidden flex-1">
                <p className="text-[10px] text-gray-400 mb-1">{item.date}</p>
                <p className="text-xs font-mono text-blue-300 truncate w-full bg-black/30 p-1 rounded">{item.fen}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {historyOpen && <div onClick={() => setHistoryOpen(false)} className="fixed inset-0 bg-black/60 z-[55] backdrop-blur-sm" />}

      {/* ── FEEDBACK FLOAT BUTTON ── */}
      <button onClick={() => setFeedbackOpen(true)} className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 w-11 h-11 md:w-14 md:h-14 bg-gradient-to-br from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-full shadow-xl shadow-blue-500/40 flex items-center justify-center transition-all hover:scale-110 border border-white/20">
        <i className="fa-solid fa-question text-lg md:text-2xl" />
      </button>

      {/* Main Content */}
      <main className="w-full flex-1 flex flex-col md:flex-row animate-fade-in relative z-10">
        {/* Upload Section */}
        <UploadSection
          ref={previewImgRef}
          showPreview={showPreview}
          previewUrl={previewUrl}
          onClickDropZone={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <ImageCropperControls
            cropMode={cropMode}
            loading={false}
            onStartCrop={startCropping}
            onCancelCrop={cancelCropping}
            onApplyCrop={handleApplyCrop}
            onNewImage={handleNewImage}
            onScan={handleScan}
          />
        </UploadSection>

        {/* Config + Result */}
        <div className="w-full md:w-1/2 bg-black/20 backdrop-blur-sm p-4 md:p-8 lg:p-10 flex flex-col pt-6 md:pt-12">
          <BoardConfig
            povChecked={povChecked}
            onPovChange={setPovChecked}
            turnChecked={turnChecked}
            onTurnChange={setTurnChecked}
          />

          {!hasResult && <ResultEmpty />}

          {hasResult && (
            <ResultDisplay
              computedFen={computedFen}
              analyzedImage={analyzedImage}
              copySuccess={copySuccess}
              rawFenBase={rawFenBase}
              onCopyFen={copyFen}
            />
          )}
        </div>
      </main>

      <HowToUse />

      <Footer onUploadClick={handleUploadClick} onBugClick={() => setBugOpen(true)} />

      <FeedbackModal
        isOpen={feedbackOpen}
        selectedTag={selectedFeedbackTag}
        feedbackText={feedbackText}
        loading={feedbackLoading}
        sent={feedbackSent}
        onClose={() => setFeedbackOpen(false)}
        onTagSelect={setSelectedFeedbackTag}
        onTextChange={setFeedbackText}
        onSubmit={handleSubmitFeedback}
      />

      <BugReportModal
        isOpen={bugOpen}
        bugText={bugText}
        loading={bugLoading}
        sent={bugSent}
        bugFileRef={bugFileRef}
        onClose={() => setBugOpen(false)}
        onTextChange={setBugText}
        onSubmit={submitBug}
      />

      <ErrorToast
        errorMsg={errorMsg}
        onDismiss={clearError}
        onRetry={() => {
          clearError()
          if (showPreview) startCropping()
        }}
      />
    </div>
  )
}