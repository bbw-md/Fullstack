package ch.diethelm.backend.repository;

import ch.diethelm.backend.model.Favourite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface FavouriteRepository extends JpaRepository<Favourite, Long> {

    boolean existsByApodDate(String apodDate);

    Optional<Favourite> findByApodDate(String apodDate);
}

