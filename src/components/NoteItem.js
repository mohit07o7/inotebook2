import React, { useContext, useState } from 'react'
import NoteContext from '../context/notes/NoteContext';

const NoteItem = (props) => {
    const context = useContext(NoteContext);
    const { deleteNote } = context;
    const {note, updateNote} = props;
    const [showModal, setShowModal] = useState(false);
    
    // Get current theme from localStorage
    const theme = localStorage.getItem('theme') || 'light';
    const isDark = theme === 'dark';
    
    return (
        <>
            <div className="col-md-3">
                <div className="card my-3" style={{ 
                    height: '250px', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    cursor: 'pointer',
                    backgroundColor: isDark ? '#343a40' : 'white',
                    color: isDark ? 'white' : 'black',
                    border: isDark ? '1px solid #495057' : '1px solid rgba(0,0,0,.125)'
                }}>
                    <div className="card-body" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }} onClick={() => setShowModal(true)}>
                        <h5 className="card-title" style={{ 
                            overflow: 'hidden', 
                            textOverflow: 'ellipsis', 
                            whiteSpace: 'nowrap',
                            marginBottom: '10px',
                            color: isDark ? 'white' : 'black'
                        }}>
                            {note.title}
                        </h5>
                        <p className="card-text" style={{ 
                            flex: 1,
                            overflow: 'auto',
                            marginBottom: '10px',
                            fontSize: '0.9rem',
                            color: isDark ? '#e9ecef' : '#212529'
                        }}>
                            {note.description}
                        </p>
                        <div style={{ marginTop: 'auto' }} onClick={(e) => e.stopPropagation()}>
                            <i className="fa-solid fa-trash mx-2" onClick={() => {deleteNote(note._id)}} style={{cursor: 'pointer', color: isDark ? '#dc3545' : '#dc3545'}}></i>
                            <i className="fa-solid fa-pen-to-square mx-2" onClick={() => {updateNote(note)}} style={{cursor: 'pointer', color: isDark ? '#0dcaf0' : '#0d6efd'}}></i>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal to view full note */}
            {showModal && (
                <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered modal-lg">
                        <div className="modal-content" style={{ backgroundColor: 'white', color: 'black' }}>
                            <div className="modal-header">
                                <h5 className="modal-title" style={{ color: 'black' }}>{note.title}</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body" style={{ maxHeight: '400px', overflowY: 'auto', whiteSpace: 'pre-wrap', wordWrap: 'break-word', color: 'black' }}>
                                <p>{note.description}</p>
                                {note.tag && <p className="text-muted"><strong>Tag:</strong> {note.tag}</p>}
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
                                <button type="button" className="btn btn-primary" onClick={() => { setShowModal(false); updateNote(note); }}>
                                    <i className="fa-solid fa-pen-to-square me-2"></i>Edit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default NoteItem