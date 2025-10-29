import React from 'react'
import {XCircle} from 'lucide-react'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Calendar as ShadCalendar } from './ui/calendar'

interface AppointmentViewProps {
    date?: string;
    time: string;
    doctorName?: string;
    doctorSpecialization?: string;
    appointmentStatus?: string;
    analysis?: string;
    onClose?: () => void;
}

function AppointmentView({ date, time, doctorName, doctorSpecialization, appointmentStatus, analysis, onClose}: AppointmentViewProps) {
  // Parse the date string to a Date object
  const selectedDate = new Date(date);
  return (
    <div className='flex flex-col items-center justify-center w-full h-full'>
        <div className='flex flex-col items-center justify-center px-6 pb-5 mb-1 pt-2 bg-blue-200/50 rounded-t-xl w-full h-full'>
            <div className='w-full flex flex-row items-center justify-between'>
                <h2 className='text-sm font-light mb-2'>Appointment Details</h2>
                <Button 
                    variant="ghost" 
                    className='hover:text-gray-300'
                    onClick={onClose}
                >
                    <XCircle className='size-14' />
                </Button>
            </div>
            <div className='w-full flex flex-col items-start gap-y-1'>
                <h2 className='text-3xl font-extralight'>{doctorName}</h2>
                <h2 className='text-sm font-light'>{doctorSpecialization}</h2>
            </div>
        </div>

        <div className='w-full h-full bg-white p-5 mt-2 rounded-b-xl'>
            <div className='flex flex-col items-start gap-y-1'>
                <div className='flex flex-row items-center justify-between gap-x-2 w-full'>
                    <div className=' flex flex-row items-center gap-x-2'>
                        <Badge variant='default' className='text-xs font-light px-4 p-2 mb-1'>{date}</Badge>
                        <Badge variant='outline' className='text-xs font-light p-2 mb-1'>{time} AM</Badge>
                    </div>
                    <Badge variant='destructive' className='text-sm font-light p-2 mb-1'>Appointment {appointmentStatus}</Badge>
                </div>
                <h2 className='text-md font-normal mb-1'>AI Analysis</h2>
                <p className='text-sm font-light text-gray-500'>
                    {analysis}
                </p>
            </div>
            <div className="mt-6 w-full flex flex-row gap-x-4">
              <ShadCalendar
                mode="single"
                selected={selectedDate}
                onSelect={() => {}}
                disabled
                className="pointer-events-none opacity-80"
              />
              <div className="flex flex-col mt-2">
                <h2 className='text-md font-normal mb-1'>Doctor's Address </h2>
                <h2 className='text-sm font-light text-gray-400 mb-2'>654 Brain Ave, Bloemfontein, FS</h2>
                <h2 className='text-md font-normal mb-1'>Doctor's Office </h2>
                <h2 className='text-sm font-light text-gray-400 mb-2'>N505</h2>
                <h2 className='text-md font-normal mb-1'>Doctor's email </h2>
                <h2 className='text-sm font-light text-gray-400 mb-2'>sofia.martinez@medcare.com</h2>
              </div>
            </div>
        </div>
        
    </div>
  )
}

export default AppointmentView