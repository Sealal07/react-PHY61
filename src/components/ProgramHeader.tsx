import styles from './ProgramHeader.module.css';
// styles - это псевдоним для модуля со стилями


interface ProgramHeaderProps{
    festivalName: string;
    totalSessions: number;
}

function ProgramHeader({festivalName, totalSessions}: ProgramHeaderProps){
    return (
        <header className={styles.header}>
            <h1 className={styles.title}>{festivalName}</h1>
            <p className={styles.counter}>Всего сеансов в программе: {totalSessions}</p>
        </header>
    );
}
export default ProgramHeader;