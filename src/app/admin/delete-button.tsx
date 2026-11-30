'use client';
export function DeleteButton() { return <button className="admin-danger" type="submit" onClick={event => { if (!window.confirm('¿Eliminar este contenido? Esta acción no se puede deshacer.')) event.preventDefault(); }}>Eliminar</button>; }
