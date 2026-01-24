import React from 'react'
import Aside from '../components/sideBar/Aside'
import Header from '../components/Header/Header'
import FloatingActionButton from '../components/FloatingActionButton'
import SectionHeader from '../components/AIAssistant/SectionHeader'
import MediaUploadCard from '../components/AIAssistant/MediaUploadCard'
import SymptomsInput from '../components/AIAssistant/SymptomsInput'
import RunInferencePanel from '../components/AIAssistant/RunInferencePanel'
import SampleResultCard from '../components/AIAssistant/SampleResultCard'
import CaseInputSection from '../components/AIAssistant/CaseInputSection'

const AiAssistant = () => {
  return (
    <div className='min-h-screen flex'>
      <Aside />
      <main className='flex-1 flex flex-col min-w-0'>
        {/* Main content goes here */}
        <Header />
        <CaseInputSection>
          <SectionHeader title="Input Case Data" />
          <MediaUploadCard />
          <SymptomsInput />
          <RunInferencePanel />

          <div className='pt-8 space-y-6'>
            {/* Additional sections can be added here */}
            <SectionHeader title="Diagnostic Results" />
            <SampleResultCard />
          </div>
        </CaseInputSection>
          
        <FloatingActionButton />

      </main>
    </div>
  )
}

export default AiAssistant
