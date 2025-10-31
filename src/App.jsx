import { useEffect, useState, useRef } from 'react'
import './App.css'

function App() {
    const [trainings, setTrainings] = useState([]);
    const dateRef = useRef();
    const distanceRef = useRef();

    useEffect(() => {
        const savingTrainings = localStorage.getItem('trainings');
        if(savingTrainings) {
            setTrainings(JSON.parse(savingTrainings));
        }
    }, []);

    useEffect(() => {
        setTimeout(() => localStorage.setItem('trainings', JSON.stringify(trainings)), 0);
    }, [trainings]);


    const controlSubmit = (e) => {
        e.preventDefault();

        const date = dateRef.current.value;
        const distance = parseFloat(distanceRef.current.value);

        if (distance === 0) {
            alert('Ошибка. Дистанция не может быть равной 0');
            return;
        } 

        const indexItemAdded = trainings.findIndex(t => t.date === date);
        const interimTrainings = [...trainings];

        if(indexItemAdded === -1) {
            const newItem = {
                id: Date.now().toString(),
                date, 
                distance,
                formattedDate: new Date(date).toLocaleDateString('ru-RU')
        };

        interimTrainings.push(newItem);
        interimTrainings.sort((a, b) => {
            return new Date(b.date) - new Date(a.date);
        });
        
        } else {
            interimTrainings[indexItemAdded].distance += distance;
        
        }

        setTrainings(interimTrainings);
    
        dateRef.current.value = '';
        distanceRef.current.value = '';
    }

    const buttonDelete = (id) => {
        setTrainings((prev) => prev.filter(t => t.id !== id));
    }

    return (
        <>
            <div className="container">
                <div className="form-container">
                    <form id="trainingForm" onSubmit={controlSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="date">Дата (ДД.ММ.ГГ)</label>
                                <input type="date" id="date" name="date" ref={dateRef}  placeholder="20.07.2019" required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="distance">Пройдено км</label>
                                <input type="number" id="distance" name="distance" ref={distanceRef}  placeholder="5.7" step="0.1" min="0" required/>
                            </div>

                            <button type="submit" className="submit-btn">OK</button>
                        </div>
                    </form>
                </div>


                <div className="data-table">
                    <div className="table-header">
                        <div className="col-date">Дата (ДД.ММ.ГГ)</div>
                        <div className="col-distance">Пройдено км</div>
                        <div className="col-actions">Действия</div>
                    </div>

                    <div className="table-body" id="tableBody">
                        {trainings.map((currentTraining) => {
                            return (
                                <div className="table-row" key={currentTraining.id}>
                                    <div className="col-date">{currentTraining.formattedDate}</div>
                                    <div className="col-distance">{currentTraining.distance.toFixed(1)}</div>
                                    <div className="col-actions">
                                        <button className="action-btn edit-btn" title="Редактировать">✎</button>
                                        <button className="action-btn delete-btn" title="Удалить" onClick={() => buttonDelete(currentTraining.id)}>✕</button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </>
    )
}

export default App
