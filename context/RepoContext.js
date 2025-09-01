'use client';

import React, { createContext, useContext, useState } from 'react';

const RepoContext = createContext();
export function RepoProvider({children}){
    const [name, setName] = useState('Ariful Islam Shakil');
    const [player1Session, setPlayer1Session] = useState({
        'name':'',
        'point':0,
        'mistake':0,
        'turn':true,


    });
    const [player2Session, setPlayer2Session] = useState({
        'name':'',
        'point':0,
        'mistake':0,
        'turn': false,

    });
    const [words, setWords] = useState([]);

    return(
        <RepoContext.Provider
        value = {{
            name, setName,
            player1Session, setPlayer1Session,
            player2Session, setPlayer2Session,
            words, setWords
        }}
        >
            {children}

        </RepoContext.Provider>
    );
}
export function useRepo(){
    return useContext(RepoContext);
}
