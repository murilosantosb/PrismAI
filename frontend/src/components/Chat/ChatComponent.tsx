import React from 'react';

// Icons
import { MdAdd } from "react-icons/md";
import { FaMicrophoneLines } from "react-icons/fa6";
import { GoArrowUp } from "react-icons/go";

// Components
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

const ChatComponent = () => {
  return (
    <section className='flex justify-center items-center flex-col w-150 h-25 gap-4 border-2 border-transparent p-5 rounded-3xl [background:linear-gradient(white,white)_padding-box,linear-gradient(to_bottom,var(--color-indigo-500),var(--color-sky-400),var(--color-cyan-400))_border-box] shadow-[0_4px_16px_rgba(56,189,248,0.2)]'>
        <input type="text" placeholder='Pergunte o que quiser' className='self-start'/>
        <div className='flex justify-between items-center w-full'>
           <section className='flex items-center gap-2'>
             <MdAdd size={30}/>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="outline">Tools</Button>} />
                    <DropdownMenuContent className="w-40" align="start">
                            <DropdownMenuGroup>
                                <DropdownMenuLabel>Ferramentas</DropdownMenuLabel>
                                <DropdownMenuItem>
                                Tool 1
                                <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                Tool 1
                                <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                Tool 1
                                <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                            <DropdownMenuSeparator />
                           
                    
                   </DropdownMenuContent>
                </DropdownMenu>
           </section>
           <section className='flex items-center gap-5'>
                <FaMicrophoneLines size={20}/>
                <Button>
                    <GoArrowUp size={30}/>
                </Button>
           </section>

        </div>
    </section>
  )
}

export default ChatComponent