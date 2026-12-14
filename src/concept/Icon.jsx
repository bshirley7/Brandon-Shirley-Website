import React from 'react';
const icons = import.meta.glob('./icons/*.svg', { eager: true, query: '?url', import: 'default' });
export const iconUrl = (name) => icons['./icons/' + name + '.svg'];
export const Icon = ({ name }) => (
  <img className="icon" src={iconUrl(name)} alt="" aria-hidden="true" />
);
