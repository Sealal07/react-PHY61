import styles from './SessionToolBar.module.css';
import type { ChangeEvent, MouseEvent } from 'react';

// интерфейс для свойств (пропсов)
interface SessionToolBarProps{
    searchQuery: string;
    hoveredTitle: string | null;
    onSearchChange: (value: string) => void;
    onResetSearch: () => void;
    onQuickHover: () => void;
}

function SessionToolBar({
    searchQuery, hoveredTitle, onSearchChange, onResetSearch, onQuickHover
}: SessionToolBarProps){

    // обработчик изменения значения поля ввода (onChange)
    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        onSearchChange(event.target.value);
    };

    // обработчик клика по кнопке отчистки (onClick)
    const handleClearClick = (_event: MouseEvent<HTMLButtonElement>) => {
        onResetSearch();
    }

    //  наведение на блок подсказки (onMouseOver)
    const handleBadgeMouseOver = (_event: MouseEvent<HTMLDivElement>) => {
        onQuickHover();
    }

    return (
        <div className={styles.toolbar}>
            <input 
                type='text'
                className={styles.input}
                value={searchQuery}
                onChange={handleInputChange}
            />
            <button onClick={handleClearClick}>
                Сбросить поиск
            </button>
            <div className={styles.previewBadge} 
                 onMouseOver={handleBadgeMouseOver}>
                {hoveredTitle}        
            </div>   
        </div>
    );
}
export default SessionToolBar;