import { useState, useContext, useEffect } from 'react';
import { NotesContext } from 'src/context/NotesContext/index';
import { notesType } from 'src/types/apps/notes';
import { Icon } from '@iconify/react';
import { Alert, AlertTitle } from 'src/components/ui/alert';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from 'src/components/ui/tooltip';
import { Input } from 'src/components/ui/input';
import AnimatedItem from 'src/components/AnimatedComponent/ListAnimation';
import SimpleBar from 'simplebar-react';

const Notelist = () => {
  const { notes, selectNote, deleteNote }: any = useContext(NotesContext);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeNoteId, setActiveNoteId] = useState<any | null>(null);

  useEffect(() => {
    if (notes.length > 0) {
      // Set the first note as active
      const firstNoteId = notes[0].id;
      setActiveNoteId(firstNoteId);
    }
  }, [notes]);

  const filterNotes = (notes: notesType[], nSearch: string) => {
    if (nSearch !== '')
      return notes.filter(
        (t: any) =>
          !t.deleted &&
          t.title.toLocaleLowerCase().concat(' ').includes(nSearch.toLocaleLowerCase()),
      );

    return notes.filter((t) => !t.deleted);
  };

  const filteredNotes = filterNotes(notes, searchTerm);

  const handleNoteClick = (noteId: any) => {
    setActiveNoteId(noteId);
    selectNote(noteId);
  };

  return (
    <>
      <div>
        <Input
          type="text"
          placeholder="Search Notes"
          value={searchTerm}
          onChange={(e: any) => setSearchTerm(e.target.value)}
          className="w-full"
        />
        <h6 className="text-base mt-6">All Notes</h6>
        <SimpleBar className="max-h-[405px] h-[calc(100vh_-_100px)]">
          <div className="flex flex-col gap-3 mt-4">
            {filteredNotes && filteredNotes.length ? (
              filteredNotes.map((note) => (
                <AnimatedItem key={note.id} index={note.id}>
                  <div key={note.id}>
                    <div
                      className={`cursor-pointer relative p-4 rounded-md bg-light${note.color
                        } dark:bg-dark${note.color}
                  ${activeNoteId === note.id ? 'scale-100' : 'scale-95'
                        } transition-transform duration-200`}
                      onClick={() => handleNoteClick(note.id)}
                    >
                      <h6 className={`text-base truncate text-${note.color}`}>{note.title}</h6>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-ld">
                          {new Date(note.datef).toLocaleDateString()}
                        </p>
                        <div>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <button
                                  aria-label="delete"
                                  className="bg-transparent h-8 w-8 text-ld p-0 flex items-center hover:bg-transparent hover:text-dark dark:hover:text-white dark:!bg-transparent"
                                  onClick={() => deleteNote(note.id)}
                                >
                                  <Icon icon="solar:trash-bin-minimalistic-outline" height={18} />
                                </button>
                              </TooltipTrigger>
                              <TooltipContent>Delete</TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedItem>
              ))
            ) : (
              <Alert variant="destructive">
                <AlertTitle>No Notes Found!</AlertTitle>
              </Alert>
            )}
          </div>
        </SimpleBar>
      </div>
    </>
  );
};
export default Notelist;
