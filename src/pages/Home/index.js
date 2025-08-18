
import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import JobsiteTable from '../../components/JobsiteTable';
import CreateJobsiteModal from '../../components/CreateJobsiteModal';
import styles from './Home.module.scss';
import { initialJobsites } from '../../data/constants';


function Home() {
  const [jobsites, setJobsites] = useState(initialJobsites);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const filteredJobsites = jobsites.filter(j => j.name.toLowerCase().includes(search.toLowerCase()));

  const handleCreate = (jobsite) => {
    setJobsites([...jobsites, jobsite]);
    setModalOpen(false);
  };

  return (
    <div className={styles.homeContainer}>
      <div className={styles.homeInner}>
        <Navbar jobsites={jobsites} />
        <div className={styles.homeCard}>
          <JobsiteTable jobsites={filteredJobsites} search={search} setSearch={setSearch} onCreate={() => setModalOpen(true)} />
        </div>
        {modalOpen && <CreateJobsiteModal onClose={() => setModalOpen(false)} onCreate={handleCreate} />}
      </div>
    </div>
  );
}

export default Home;